import { IsBoolean, IsEnum, IsOptional } from 'class-validator';
import { BaseQuery } from 'src/common/dto';
import { Gender, Role } from 'src/common/constants';

export class UserQueryResponseDto {
  username: string;
  firstName: string;
  lastName: string;
  picture: string;
  role: Role;
  joinedAt: Date;
}

export class UserQuery extends BaseQuery {
  @IsOptional()
  @IsEnum(Role)
  role?: Role;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @IsBoolean()
  isVerified?: boolean;

  @IsOptional()
  @IsEnum(Gender)
  gender: Gender;
}
