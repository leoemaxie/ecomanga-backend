import { IsAlpha, IsOptional, IsString, Matches } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { PaginationQueryDto } from './pagination.dto';

export class BaseQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({
    description:
      'Sort by field in format: -field1,field2 where field is a column name and must be alphanumeric and start with a letter',
    example: '-createdAt,name',
  })
  @IsOptional()
  @IsString()
  @Matches(/^(-?[a-zA-Z][a-zA-Z0-9_]*)(,(-?[a-zA-Z][a-zA-Z0-9_]*))*$/, {
    message: 'Sort must be in format: -field,field2,-field3',
  })
  sort?: string;

  @IsOptional()
  @IsAlpha()
  group?: string;
}
