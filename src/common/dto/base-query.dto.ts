import {
  IsAlpha,
  IsIn,
  IsISO8601,
  IsOptional,
  IsPositive,
  IsString,
  Matches,
} from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { PaginationQueryDto } from './pagination.dto';
import { Type } from 'class-transformer';

export class BaseQueryDto extends PaginationQueryDto {
  @IsOptional()
  @IsString()
  @Matches(/^(-?[a-zA-Z][a-zA-Z0-9_]*)(,(-?[a-zA-Z][a-zA-Z0-9_]*))*$/, {
    message: 'sort must be in format: -field1,field2,-field3',
  })
  @ApiPropertyOptional({
    description:
      'Sort by field in format: -field1,field2 where field is a column name and must be alphanumeric and start with a letter',
    example: '-createdAt,name',
  })
  sort?: string;

  @IsOptional()
  @IsISO8601()
  @ApiPropertyOptional({
    description: 'Start date. Filter by date range in format: YYYY-MM-DD',
    example: '2023-01-01',
  })
  from?: string;

  @IsOptional()
  @IsISO8601()
  @ApiPropertyOptional({
    description: 'End date. Filter by date range in format: YYYY-MM-DD.',
    example: '2023-01-09',
  })
  to?: string;

  @IsOptional()
  @IsPositive()
  @Type(() => Number)
  @ApiPropertyOptional({
    description:
      'Filter by relative date range. That is number of days from today. Overrides from and to.',
    example: 7,
  })
  lastDays?: number;

  @IsOptional()
  @Matches(/^([0-1][1-9]|2[0-3]):([0-5][0-9]):([0-5][0-9])$/, {
    message: 'fromTime must be in format: HH:mm:ss',
  })
  @ApiPropertyOptional({
    description:
      'Start time. Filter by time range in format: HH:mm:ss. 24h format',
    example: '09:36:00',
  })
  fromTime?: string;

  @IsOptional()
  @Matches(/^([0-1][1-9]|2[0-3]):([0-5][0-9]):([0-5][0-9])$/, {
    message: 'toTime must be in the format: HH:mm:ss',
  })
  @ApiPropertyOptional({
    description:
      'End time. Filter by time range in format: HH:mm:ss. 24h format',
    example: '19:36:00',
  })
  toTime?: string;

  @IsOptional()
  @IsIn(['createdAt', 'updatedAt'])
  @ApiPropertyOptional({
    description:
      'Date field to filter by. Must be one of: createdAt, updatedAt',
    example: 'createdAt',
    default: 'createdAt',
  })
  dateField?: string = 'createdAt';

  @IsOptional()
  @IsAlpha()
  group?: string;
}
