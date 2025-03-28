import { IsBoolean, IsEnum, IsIn, IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { SearchQueryDto } from 'src/common/dto';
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

  @IsOptional()
  @IsIn(['createdAt', 'updatedAt', 'joinedAt'])
  @ApiPropertyOptional({
    description:
      'Date field to filter by. Must be one of: createdAt, updatedAt, joinedAt',
    example: 'createdAt',
  })
  declare dateField?: string;
}
