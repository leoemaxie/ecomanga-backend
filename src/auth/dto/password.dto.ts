import { PickType } from '@nestjs/swagger';
import { Matches } from 'class-validator';
import { CreateUserDto } from 'src/user/dto';

export class ResetPasswordDto extends PickType(CreateUserDto, [
  'email',
  'password',
]) {
  @Matches(/^[0-9]{6}$/, { message: 'Invalid OTP' })
  otp: string;
}

export class ForgotPasswordDto extends PickType(CreateUserDto, ['email']) {}

export class ForgotPasswordResponseDto {
  message: string;
  passwordResetCount: number;
}
