import { PickType } from '@nestjs/swagger';
import { IsAlpha, IsDate, IsEnum, IsOptional } from 'class-validator';
import { Priority, TimePeriod } from 'src/common/constants';
import { BaseQueryDto } from 'src/common/dto';

export class GetActivityQueryDto extends BaseQueryDto {
  @IsOptional()
  @IsAlpha()
  name?: string;

  @IsOptional()
  @IsEnum(Priority)
  priority?: Priority;

  @IsOptional()
  @IsDate()
  createdAt?: Date;

  @IsOptional()
  @IsEnum(TimePeriod)
  period?: TimePeriod;
}

export class DeleteActivityQueryDto extends PickType(GetActivityQueryDto, [
  'period',
  'priority',
]) {}
