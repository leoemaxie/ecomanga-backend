import { Type } from 'class-transformer';
import {
  IsAlpha,
  IsCreditCard,
  IsDateString,
  IsPositive,
  Length,
} from 'class-validator';

export class AddPaymentMethodDto {
  @IsCreditCard()
  cardNumber: string;

  @IsAlpha()
  cardHolder: string;

  @IsDateString()
  expirationDate: string;

  @Length(3, 3)
  @IsPositive()
  @Type(() => Number)
  cvv: string;
}
