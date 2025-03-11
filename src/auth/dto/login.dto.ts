import { IsEmail, IsOptional, IsStrongPassword } from 'class-validator';

export class LoginDto {
  @IsEmail()
  email: string;

  @IsStrongPassword()
  password: string;

  /**
   * The device ID to be used to identify the device.
   * This is optional.
   * If not provided, the device ID will be generated.
   */
  @IsOptional()
  deviceId?: number;
}

export class LoginResponseDto {
  /**
   * The user ID.
   */
  userId: string;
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
