import { IsAlpha, IsOptional, IsString, Matches } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { PaginationQueryDto } from './pagination.dto';

export class BaseQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({
    description:
      'Sort by field in format: field:asc|desc where field is a column name and must be alphanumeric and start with a letter',
    example: 'createdAt:asc',
  })
  @IsOptional()
  @IsString()
  @Matches(/^[a-zA-Z]+[a-zA-Z0-9_]*:(asc|desc)$/, {
    message: 'Sort must be in format: field:asc|desc',
  })
  sort?: string;

  @IsOptional()
  @IsAlpha()
  group?: string;
}
