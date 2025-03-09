import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { ConfigService } from '@nestjs/config';
import { EntityManager } from '@mikro-orm/postgresql';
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
import { PasswordResetEvent, UserLoggedInEvent } from 'src/common/events';
import { Token } from 'src/entities';

@Injectable()
export class AuthService {
  constructor(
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
    const device = await this.userService.login(user, 1);
    const payload = { sub: user.userId, role: user.role, device: device.id };
    const data = {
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
    return data;
  }

  async logout(logoutDto: LogoutDto) {
    // Blacklist the refresh token
  }

  async refresh(refreshToken: string): Promise<RefreshResponseDto> {
    try {
      const { sub, role } = this.jwtService.verify(refreshToken, {
        secret: this.configService.get('JWT_REFRESH_SECRET'),
      });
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

    const token = new Token(
      user,
      TokenType.PASSWORD_RESET,
      this.jwtService.sign(
        { userId: user.userId, email: user.email },
        {
          secret: this.configService.get('JWT_PASSWORD_RESET_SECRET'),
          expiresIn: '3h',
        },
      ),
    );
    await this.em.persistAndFlush(token);
    this.eventEmitter.emitAsync(
      Account.PASSWORD_RESET,
      new PasswordResetEvent(user, token),
    );
  }

  async resetPassword(dto: ResetPasswordDto) {
    const { email, otp, password } = dto;
    const tokenEntity = await this.em.findOne(Token, {
      otp,
      type: TokenType.PASSWORD_RESET,
      user: { email },
    });
    if (!tokenEntity || tokenEntity.expiresAt < new Date()) {
      throw new NotFoundException('Token not found or expired');
    }

    if (tokenEntity.count > +5) {
      this.em.removeAndFlush(tokenEntity);
    }

    const { userId, email: jwtEmail } = this.jwtService.verify(
      tokenEntity.token,
      {
        secret: this.configService.get('JWT_PASSWORD_RESET_SECRET'),
      },
    );

    if (!userId || jwtEmail !== email) {
      tokenEntity.count += 1;
      throw new UnauthorizedException('Invalid token ');
    }

    const user = await this.userService.findById(userId);
    user.password = password;
    this.em.remove(tokenEntity);
    this.em.persist(user);
    await this.em.flush();
  }

  async verifyEmail(dto: VerifyEmailDto) {
    const { email, otp } = dto;
    const tokenEntity = await this.em.findOne(Token, {
      otp,
      type: TokenType.EMAIL_VERIFICATION,
      user: { email },
    });
    if (!tokenEntity || tokenEntity.expiresAt < new Date()) {
      throw new NotFoundException('Token not found or expired');
    }

    const user = await this.userService.findByEmail(email);
    user.isVerified = true;
    this.em.remove(tokenEntity);
    this.em.persist(user);
    await this.em.flush();
  } 
}
