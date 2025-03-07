import { IsBoolean, IsEnum, IsOptional, IsString } from 'class-validator';
import {  SearchQueryDto } from 'src/common/dto';
import { Gender, Role } from 'src/common/constants';

export class UserQueryDto extends SearchQueryDto {
  @IsOptional()
  @IsEnum(Role)
  role?: Role;

  @IsOptional()
  @IsBoolean()
  isVerified?: boolean;

  @IsOptional()
  @IsEnum(Gender)
  gender?: Gender;
}
