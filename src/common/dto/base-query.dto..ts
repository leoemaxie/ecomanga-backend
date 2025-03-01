import { IsOptional, IsString, Matches } from 'class-validator';
import { PaginationQuery } from './pagination.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class BaseQuery extends PaginationQuery {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({
    description:
      'Sort by field in format: field:asc|desc where field is a column name and must be alphanumeric and start with a letter',
    example: 'title:asc',
  })
  @IsOptional()
  @IsString()
  @Matches(/^[a-zA-Z]+[a-zA-Z0-9_]*:(asc|desc)$/)
  sort?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  group?: string;
}
