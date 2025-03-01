import { IsDate, IsOptional, MinDate } from 'class-validator';
import { BaseQuery } from 'src/common/dto';

export class OrderQuery extends BaseQuery {
  @IsOptional()
  @IsDate()
  @MinDate(new Date('2025-01-01'))
  date: Date;
}
