import { ApiProperty } from '@nestjs/swagger';
import {
  IsAlpha,
  IsEmail,
  IsMobilePhone,
  IsStrongPassword,
} from 'class-validator';

export class CreateUserDto {
  @ApiProperty()
  @IsAlpha()
  firstName!: string;

  @ApiProperty()
  @IsAlpha()
  lastName!: string;

  @ApiProperty()
  @IsEmail()
  email!: string;

  @ApiProperty({
    minLength: 8,
    maxLength: 20,
    example: 'strongPassword!123',
    description:
      'Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character',
  })
  @IsStrongPassword()
  password!: string;

  @ApiProperty()
  @IsMobilePhone()
  phoneNo!: string;
}
