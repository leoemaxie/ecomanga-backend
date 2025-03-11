import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { EventEmitter2, OnEvent } from '@nestjs/event-emitter';
import { ConfigService } from '@nestjs/config';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';
import { EntityManager } from '@mikro-orm/postgresql';
import * as argon from 'argon2';
import { UserService } from '../user/user.service';
import {
  ForgotPasswordDto,
  LoginDto,
  LoginResponseDto,
  LogoutDto,
  RefreshResponseDto,
  ResetPasswordDto,
  VerifyEmailDto,
} from './dto';
import { Account, TokenType } from 'src/common/constants';
import {
  AccountCreatedEvent,
  AccountLoggedOutEvent,
  PasswordResetEvent,
  UserLoggedInEvent,
} from 'src/common/events';
import { Token } from 'src/entities';

@Injectable()
export class AuthService {
  constructor(
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
    private userService: UserService,
    private jwtService: JwtService,
    private configService: ConfigService,
    private eventEmitter: EventEmitter2,
    private em: EntityManager,
  ) {}

  async validateUser(email: string, password: string) {
    const user = await this.userService.findByEmail(email);

    if (!user || !(await user.verifyPassword(password))) {
      throw new UnauthorizedException();
    }
    if (user.isBlockedUntil && user.isBlockedUntil > new Date()) {
      throw new UnauthorizedException('User is blocked');
    }
    return user;
  }

  async login(loginDto: LoginDto): Promise<LoginResponseDto> {
    const user = await this.validateUser(loginDto.email, loginDto.password);
    await this.userService.login(user, loginDto.deviceId);
    const payload = {
      sub: user.userId,
      role: user.role,
      device: loginDto.deviceId,
    };
    const data = {
      userId: user.userId,
      accessToken: this.jwtService.sign(payload, {
        secret: this.configService.get('JWT_SECRET'),
        expiresIn: this.configService.get('JWT_EXPIRATION_TIME') ?? '60m',
      }),
      refreshToken: this.jwtService.sign(payload, {
        secret: this.configService.get('JWT_REFRESH_SECRET'),
        expiresIn:
          this.configService.get('JWT_REFRESH_EXPIRATION_TIME') ?? '7d',
      }),
    };

    this.eventEmitter.emitAsync(Account.LOGGEDIN, new UserLoggedInEvent(user));
    this.eventEmitter.emitAsync('login.success', data);
    this.cacheManager.set(
      data.userId,
      argon.hash(data.refreshToken),
      60 * 60 * 24 * 7,
    );
    return data;
  }

  @OnEvent('login.success')
  async cacheRefreshToken(payload) {
    const tokens =
      (await this.cacheManager.get<string[]>(payload.userId)) || [];
    tokens.push(await argon.hash(payload.refreshToken));
    await this.cacheManager.set(payload.userId, tokens, 60 * 60 * 24 * 7);
  }

  private async verifyRefreshToken(refreshToken: string, userId: string) {
    const token = await this.cacheManager.get<string[]>(userId);

    for (const t of token) {
      if (await argon.verify(t, refreshToken)) {
        return t;
      }
    }

    throw new UnauthorizedException('Invalid refresh token');
  }

  @OnEvent(Account.PASSWORD_RESET)
  clearAllRefreshTokens(userId: string) {
    this.cacheManager.del(userId);
  }

  @OnEvent(Account.LOGGED_OUT)
  async clearRefreshToken(payload: AccountLoggedOutEvent) {
    const hashedToken = await this.verifyRefreshToken(
      payload.refreshToken,
      payload.userId,
    );
    const tokens =
      (await this.cacheManager.get<string[]>(payload.userId)) || [];
    const index = tokens.indexOf(hashedToken);

    if (index > -1) {
      tokens.splice(index, 1);
    }
    await this.cacheManager.set(payload.userId, tokens, 60 * 60 * 24 * 7);
  }

  async logout(logoutDto: LogoutDto) {
    this.eventEmitter.emitAsync(
      Account.LOGGED_OUT,
      new AccountLoggedOutEvent(logoutDto.id, logoutDto.token),
    );
  }

  async refresh(refreshToken: string): Promise<RefreshResponseDto> {
    try {
      const { sub, role } = this.jwtService.verify(refreshToken, {
        secret: this.configService.get('JWT_REFRESH_SECRET'),
      });
      await this.verifyRefreshToken(refreshToken, sub);
      const expirationTime =
        this.configService.get('JWT_EXPIRATION_TIME') ?? 3600;
      return {
        accessToken: this.jwtService.sign(
          { sub, role },
          {
            secret: this.configService.get('JWT_SECRET'),
            expiresIn: expirationTime,
          },
        ),
        expiresIn: expirationTime,
      };
    } catch (error) {
      throw error;
    }
  }

  async googleLogin(req) {
    if (!req.user) {
      return 'No user from google';
    }

    const user = await this.userService.findByEmail(req.user.email);
    if (!user) {
      return 'No user from google';
    }

    return user;
  }

  async forgotPassword(dto: ForgotPasswordDto) {
    const { email } = dto;
    const user = await this.userService.findByEmail(email);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (user.isBlockedUntil && user.isBlockedUntil > new Date()) {
      throw new UnauthorizedException('User is blocked');
    }

    if (!user.isVerified) {
      throw new BadRequestException('Email not verified');
    }

    let count = 0;
    const existingToken = await this.em.findOne(Token, {
      user: { email },
      type: TokenType.PASSWORD_RESET,
    });

    if (existingToken) {
      count = existingToken.count;
      this.em.remove(existingToken);
    }

    if (count > 5) {
      this.em.flush();
      throw new BadRequestException({
        message: 'Too many requests',
        NextRetry: new Date(Date.now() + 1000 * 60 * 60),
      });
    }

    const token = new Token({
      user,
      type: TokenType.PASSWORD_RESET,
      count: count + 1,
    });
    await this.em.persistAndFlush(token);
    this.eventEmitter.emitAsync(
      Account.PASSWORD_RESET,
      new PasswordResetEvent(user, token),
    );

    return {
      message: 'Password reset link sent',
      passwordResetCount: count,
    };
  }

  async resetPassword(dto: ResetPasswordDto) {
    const { email, otp, password } = dto;
    const token = await this.em.findOne(Token, {
      type: TokenType.PASSWORD_RESET,
      user: { email },
    });

    if (!token || token.expiresAt < new Date()) {
      throw new NotFoundException('Token not found or expired');
    }

    if (!(await token.verifyOtp(otp))) {
      throw new UnauthorizedException('Invalid OTP');
    }

    token.user.password = password;
    await this.em.removeAndFlush(token);
    this.eventEmitter.emit(Account.PASSWORD_RESET, token.user.userId);
    return this.login({ email, password });
  }

  async requestEmailVerification(email: string) {
    const user = await this.userService.findByEmail(email);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (user.isVerified) {
      throw new BadRequestException('Email already verified');
    }

    let count = 0;
    const existingToken = await this.em.findOne(Token, {
      user: { email },
      type: TokenType.EMAIL_VERIFICATION,
    });

    //Logic error. What if a user tries to verify their email more than 5 times? the token has been removed
    //but the count is now 0
    if (existingToken) {
      count = existingToken.count;
      this.em.remove(existingToken);
    }

    if (count > 5) {
      this.em.flush();
      throw new BadRequestException({
        message: 'Too many requests',
        NextRetry: new Date(Date.now() + 1000 * 60 * 60),
      });
    }

    const token = new Token({
      user,
      type: TokenType.EMAIL_VERIFICATION,
      count: count + 1,
    });

    await this.em.persistAndFlush(token);
    this.eventEmitter.emitAsync(
      Account.CREATED,
      new AccountCreatedEvent(user, token),
    );
  }

  async verifyEmail(dto: VerifyEmailDto) {
    const { email, otp } = dto;
    const token = await this.em.findOne(Token, {
      type: TokenType.EMAIL_VERIFICATION,
      user: { email },
    });

    if (!token || token.expiresAt < new Date()) {
      throw new NotFoundException('Token not found or expired');
    }

    if (!(await token.verifyOtp(otp))) {
      throw new UnauthorizedException('Invalid OTP');
    }

    if (token.user.isVerified) {
      throw new BadRequestException('Email already verified');
    }

    token.user.isVerified = true;
    this.em.removeAndFlush(token);
  }
}
