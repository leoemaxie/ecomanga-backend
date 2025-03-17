import { IsString, IsPositive, Min, IsNumber } from 'class-validator';

export class CreateProductDto {
  @IsString()
  name: string;

  @IsString()
  description: string;

  @IsPositive()
  price!: number;

  @IsString()
  category: string;

  @Min(0)
  @IsNumber()
  stock: number;
}
