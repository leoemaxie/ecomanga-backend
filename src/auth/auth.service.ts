import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { UserService } from '../user/user.service';
import {
  LoginDto,
  LoginResponseDto,
  LogoutDto,
  RefreshResponseDto,
} from './dto';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  async validateUser(email: string, password: string) {
    const user = await this.userService.findByEmail(email);
    if (user && (await user.verifyPassword(password))) {
      return user;
    }
    throw new UnauthorizedException();
  }

  async login(loginDto: LoginDto): Promise<LoginResponseDto> {
    const user = await this.validateUser(loginDto.email, loginDto.password);
    const payload = { sub: user.id, role: user.role };
    return {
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
  }

  async logout(logoutDto: LogoutDto) {
    // Blacklist the refresh token
  }

  async refresh(refreshToken: string): Promise<RefreshResponseDto> {
    try {
      const payload = this.jwtService.verify(refreshToken, {
        secret: this.configService.get('JWT_REFRESH_SECRET'),
      });
      const expirationTime =
        this.configService.get('JWT_EXPIRATION_TIME') ?? 3600;
      return {
        accessToken: this.jwtService.sign(payload, {
          secret: this.configService.get('JWT_SECRET'),
        }),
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
}
