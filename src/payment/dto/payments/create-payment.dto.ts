import { IsAlpha, IsPositive, IsString } from 'class-validator';

export class CreatePaymentDto {
  @IsPositive()
  amount: number;

  @IsPositive()
  paymentMethodId: number;

  @IsAlpha()
  currency: string;

  @IsString()
  description: string;
}
