import { OmitType, PartialType } from '@nestjs/swagger';
import { IsDate, IsEnum, IsOptional, MinDate } from 'class-validator';
import { CreateUserDto } from './create-user.dto';
import { Gender } from 'src/common/constants';

export class UpdateUserDto extends PartialType(
  OmitType(CreateUserDto, ['password', 'email', 'role']),
) {
  @IsOptional()
  @IsDate()
  @MinDate(new Date(new Date().setFullYear(new Date().getFullYear() - 13)), {
    message: 'You must be at least 13 years old to register',
  })
  dob: Date;

  @IsOptional()
  @IsEnum(Gender)
  gender: Gender;
}
