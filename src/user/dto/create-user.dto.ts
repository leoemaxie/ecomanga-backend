import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsAlpha,
  IsAlphanumeric,
  IsEmail,
  IsMobilePhone,
  IsStrongPassword,
} from 'class-validator';

export class CreateUserDto {
  @IsAlpha()
  @Transform(
    ({ value }) => value[0].toUpperCase() + value.slice(1).toLowerCase(),
  )
  firstName!: string;

  @IsAlpha()
  @Transform(
    ({ value }) => value[0].toUpperCase() + value.slice(1).toLowerCase(),
  )
  lastName!: string;

  @IsAlphanumeric()
  @Transform(({ value }) => value.toLowerCase())
  username!: string;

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

  @IsMobilePhone()
  phoneNo!: string;
}
