import { IsString } from 'class-validator';
export class RefreshDto {
  /**
   * The refresh token to be used to get a new access token.
   */
  @IsString()
  refreshToken: string;
}

export class RefreshResponseDto {
  /**
   * The new access token to be used in the Authorization header for protected routes.
   * Expires in 60 minutes.
   */
  accessToken: string;

  /**
   * The expiration time of the access token in seconds.
   * This is should be used by the client to determine when to refresh the token.
   */
  expiresIn: number;
}
