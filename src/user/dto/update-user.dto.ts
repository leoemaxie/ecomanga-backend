import { OmitType, PartialType } from '@nestjs/swagger';
import { IsDate, IsEnum, IsOptional, MinDate } from 'class-validator';
import { CreateUserDto } from './create-user.dto';
import { Gender } from 'src/common/constants';
import { Transform } from 'class-transformer';

export class UpdateUserDto extends PartialType(
  OmitType(CreateUserDto, ['password', 'email', 'username']),
) {
  @IsOptional()
  @IsDate()
  @MinDate(new Date(new Date().setFullYear(new Date().getFullYear() - 13)), {
    message: 'You must be at least 13 years old to register',
  })
  dob: Date;

  @IsOptional()
  @IsEnum(Gender)
  @Transform(({ value }) => Gender[value])
  gender: Gender;
}
