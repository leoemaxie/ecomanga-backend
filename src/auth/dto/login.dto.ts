import { IsEmail, IsStrongPassword } from 'class-validator';

export class LoginDto {
  @IsEmail()
  email: string;

  @IsStrongPassword()
  password: string;
}

export class LoginResponseDto {
  /**
   * The access token to be used in the Authorization header for protected routes.
   * Expires in 60 minutes.
   */
  accessToken: string;
  /**
   * The refresh token to be used to get a new access token.
   * Expires in 7 days.
   */
  refreshToken: string;
}
