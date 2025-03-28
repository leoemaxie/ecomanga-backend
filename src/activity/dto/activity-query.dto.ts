import { PickType } from '@nestjs/swagger';
import { IsAlpha, IsDate, IsEnum, IsOptional } from 'class-validator';
import { Priority } from 'src/common/constants';
import { BaseQueryDto } from 'src/common/dto';

export class GetActivityQueryDto extends BaseQueryDto {
  @IsOptional()
  @IsAlpha()
  name?: string;

  @IsOptional()
  @IsEnum(Priority)
  priority?: Priority;
}

export class DeleteActivityQueryDto extends PickType(GetActivityQueryDto, [
  'from',
  'to',
  'lastDays',
  'fromTime',
  'toTime',
  'priority',
  'dateField',
]) {}
