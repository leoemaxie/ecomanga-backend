import { IsString } from 'class-validator';

export class LogoutDto {
  /*
   * The user id.
   */
  @IsString()
  id: string;

  /*
   * The refresh token to be invalidated.
   */
  @IsString()
  token: string;
}
