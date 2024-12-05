import { Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';
import { GoogleOAuthGuard } from '../guards/google-auth.guard';
import { FacebookAuthGuard } from '../guards/facebook-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @ApiOperation({ summary: 'Initiate login via google oauth 2.0' })
  @Get('google')
  @UseGuards(GoogleOAuthGuard)
  async googleAuth(@Req() req) {}

  @Get('google/callback')
  @UseGuards(GoogleOAuthGuard)
  googleAuthRedirect(@Req() req) {
    return this.authService.googleLogin(req);
  }

  @ApiOperation({ summary: 'Initiate login via facebook oauth 2.0' })
  @Get('facebook')
  @UseGuards(FacebookAuthGuard)
  async facebookAuth(@Req() req) {}

  @ApiOperation({ summary: 'Login via email and password' })
  @Post('login')
  async login(@Req() req) {
    return this.authService.login(req.user);
  }
}
