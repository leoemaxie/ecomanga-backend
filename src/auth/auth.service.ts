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
  ForgotPasswordResponseDto,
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
import { Token, User } from 'src/entities';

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

  private async getUserByEmail(email: string) {
    const user = await this.userService.findByEmail(email);
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  private async generateTokens(user: User, deviceId: number) {
    const payload = { sub: user.userId, role: user.role, device: deviceId };
    const accessToken = this.jwtService.sign(payload, {
      secret: this.configService.get('JWT_SECRET'),
      expiresIn: this.configService.get('JWT_EXPIRATION_TIME') ?? '60d',
    });
    const refreshToken = this.jwtService.sign(payload, {
      secret: this.configService.get('JWT_REFRESH_SECRET'),
      expiresIn: this.configService.get('JWT_REFRESH_EXPIRATION_TIME') ?? '7d',
    });
    return { accessToken, refreshToken };
  }

  async validateUser(email: string, password: string) {
    const user = await this.getUserByEmail(email);
    if (!(await user.verifyPassword(password))) {
      throw new UnauthorizedException('Invalid email address or password');
    }
    if (user.isBlockedUntil && user.isBlockedUntil > new Date()) {
      throw new UnauthorizedException('User is blocked');
    }
    return user;
  }

  async login(loginDto: LoginDto): Promise<LoginResponseDto> {
    const user = await this.validateUser(loginDto.email, loginDto.password);
    await this.userService.login(user, loginDto.deviceId);
    const tokens = await this.generateTokens(user, loginDto.deviceId);
    this.eventEmitter.emitAsync(Account.LOGGEDIN, new UserLoggedInEvent(user));
    this.eventEmitter.emitAsync('login.success', tokens);
    await this.cacheManager.set(
      user.userId,
      argon.hash(tokens.refreshToken),
      60 * 60 * 24 * 7,
    );
    return { userId: user.userId, ...tokens };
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
      const expiresIn = this.configService.get('JWT_EXPIRATION_TIME') ?? 3600;
      const accessToken = this.jwtService.sign(
        { sub, role },
        { secret: this.configService.get('JWT_SECRET'), expiresIn },
      );
      return { accessToken, expiresIn };
    } catch (error) {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  async googleLogin(req) {
    if (!req.user) return 'No user from google';
    const user = await this.getUserByEmail(req.user.email);
    return user;
  }

  async forgotPassword(
    dto: ForgotPasswordDto,
  ): Promise<ForgotPasswordResponseDto> {
    const user = await this.getUserByEmail(dto.email);
    if (user.isBlockedUntil && user.isBlockedUntil > new Date()) {
      throw new UnauthorizedException('User is blocked');
    }
    if (!user.isVerified) {
      throw new BadRequestException('Email not verified');
    }

    const existingToken = await this.em.findOne(Token, {
      user: { email: dto.email },
      type: TokenType.PASSWORD_RESET,
    });

    const count = existingToken ? existingToken.count : 0;
    if (existingToken) this.em.remove(existingToken);
    if (count > 5) {
      await this.em.flush();
      throw new BadRequestException('Too many requests');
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

    return { message: 'Password reset link sent', passwordResetCount: count };
  }

  async resetPassword(dto: ResetPasswordDto) {
    const token = await this.em.findOne(Token, {
      type: TokenType.PASSWORD_RESET,
      user: { email: dto.email },
    });

    if (!token || token.expiresAt < new Date()) {
      throw new NotFoundException('Token not found or expired');
    }
    if (!(await token.verifyOtp(dto.otp))) {
      throw new UnauthorizedException('Invalid OTP');
    }

    token.user.password = dto.password;
    await this.em.removeAndFlush(token);
    this.eventEmitter.emit(Account.PASSWORD_RESET, token.user.userId);
    return this.login({ email: dto.email, password: dto.password });
  }

  async requestEmailVerification(email: string) {
    const user = await this.getUserByEmail(email);
    if (user.isVerified) {
      throw new BadRequestException('Email already verified');
    }

    const existingToken = await this.em.findOne(Token, {
      user: { email },
      type: TokenType.EMAIL_VERIFICATION,
    });

    const count = existingToken ? existingToken.count : 0;
    if (existingToken) this.em.remove(existingToken);
    if (count > 5) {
      await this.em.flush();
      throw new BadRequestException('Too many requests');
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

  @OnEvent(Account.LOGGED_OUT)
  async clearRefreshToken(payload: AccountLoggedOutEvent) {
    const hashedToken = await this.verifyRefreshToken(
      payload.refreshToken,
      payload.userId,
    );
    const tokens =
      (await this.cacheManager.get<string[]>(payload.userId)) || [];
    const index = tokens.indexOf(hashedToken);
    if (index > -1) tokens.splice(index, 1);
    await this.cacheManager.set(
      payload.userId,
      tokens,
      this.configService.get('JWT_REFRESH_EXPIRATION_TIME') ?? 60 * 60 * 24 * 7,
    );
  }

  async verifyEmail(dto: VerifyEmailDto) {
    const token = await this.em.findOne(Token, {
      type: TokenType.EMAIL_VERIFICATION,
      user: { email: dto.email },
    });

    if (!token || token.expiresAt < new Date()) {
      throw new NotFoundException('Token not found or expired');
    }
    if (!(await token.verifyOtp(dto.otp))) {
      throw new UnauthorizedException('Invalid OTP');
    }
    if (token.user.isVerified) {
      throw new BadRequestException('Email already verified');
    }

    token.user.isVerified = true;
    token.user.emailVerifiedAt = new Date();
    await this.em.removeAndFlush(token);
  }

  private async verifyRefreshToken(refreshToken: string, userId: string) {
    const tokens = await this.cacheManager.get<string[]>(userId);
    for (const token of tokens) {
      if (await argon.verify(token, refreshToken)) return token;
    }
    throw new UnauthorizedException('Invalid refresh token');
  }

  @OnEvent('login.success')
  async cacheRefreshToken(payload: AccountLoggedOutEvent) {
    const tokens =
      (await this.cacheManager.get<string[]>(payload.userId)) || [];
    tokens.push(await argon.hash(payload.refreshToken));
    await this.cacheManager.set(
      payload.userId,
      tokens,
      this.configService.get('JWT_REFRESH_EXPIRATION_TIME') ?? 60 * 60 * 24 * 7,
    );
  }

  @OnEvent(Account.PASSWORD_RESET)
  clearAllRefreshTokens(userId: string) {
    this.cacheManager.del(userId);
  }
}
