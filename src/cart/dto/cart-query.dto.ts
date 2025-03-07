import { IsOptional, IsPositive } from 'class-validator';
import { BaseQueryDto } from 'src/common/dto';

export class CartQueryDto extends BaseQueryDto {
  @IsOptional()
  @IsPositive()
  productId: number;

  @IsOptional()
  @IsPositive()
  userId: number;

  @IsOptional()
  @IsPositive()
  quantity: number;

  @IsOptional()
  @IsPositive()
  price: number;

  @IsOptional()
  @IsPositive()
  total: number;
}
