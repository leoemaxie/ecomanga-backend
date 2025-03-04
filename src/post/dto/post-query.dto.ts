import { IsDate, IsOptional, MinDate } from 'class-validator';
import { BaseQueryDto } from 'src/common/dto';

export class PostQueryDto extends BaseQueryDto {
  @IsOptional()
  author: string;

  @IsOptional()
  @IsDate()
  @MinDate(new Date('2025-01-01'))
  date: Date;
}
