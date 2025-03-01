import 'reflect-metadata';
import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsAlpha,
  IsAlphanumeric,
  IsEmail,
  IsEnum,
  IsMobilePhone,
  IsNotEmpty,
  IsStrongPassword,
} from 'class-validator';
import { Role } from 'src/common/constants';

export class CreateUserDto {
  @IsAlpha()
  @IsNotEmpty()
  // @Transform(
  //   ({ value }) => value[0].toUpperCase() + value.slice(1).toLowerCase(),
  // )
  firstName!: string;

  @IsAlpha()
  @IsNotEmpty()
  // @Transform(
  //   ({ value }) => value[0].toUpperCase() + value.slice(1).toLowerCase(),
  // )
  lastName!: string;

  @IsNotEmpty()
  @IsAlphanumeric()
  // @Transform(({ value }) => value.toLowerCase())
  username!: string;

  @IsEmail()
  @IsNotEmpty()
  email!: string;

  @ApiProperty({
    minLength: 8,
    maxLength: 20,
    example: 'strongPassword!123',
    description:
      'Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character',
  })
  @IsStrongPassword()
  @IsNotEmpty()
  password!: string;

  @IsMobilePhone()
  @IsNotEmpty()
  phoneNo!: string;

  @IsEnum(Role)
  role?: Role = Role.USER;
}
