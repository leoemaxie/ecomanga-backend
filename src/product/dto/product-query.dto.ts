import { IsOptional, IsPositive, IsString } from 'class-validator';
import { BaseQueryDto } from 'src/common/dto';

export class ProductQueryDto extends BaseQueryDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsPositive()
  price?: number;

  @IsOptional()
  @IsPositive()
  quantity?: number;
}
