import { IsOptional } from 'class-validator';
import { BaseQueryDto } from './base-query.dto';

export class SearchQueryDto extends BaseQueryDto {
  @IsOptional()
  search?: string;
}
