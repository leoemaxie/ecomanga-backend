import { PickType } from '@nestjs/swagger';
import { ResetPasswordDto } from './password.dto';

export class VerifyEmailDto extends PickType(ResetPasswordDto, [
  'email',
  'otp',
]) {}

export class ResendEmailDto extends PickType(VerifyEmailDto, ['email']) {}
