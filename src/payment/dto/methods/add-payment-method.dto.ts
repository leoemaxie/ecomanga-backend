import {
  IsCreditCard,
  IsDateString,
  IsPositive,
  Length,
} from 'class-validator';

export class AddPaymentMethodDto {
  @IsCreditCard()
  cardNumber: string;

  cardHolder: string;

  @IsDateString()
  expirationDate: string;

  @Length(3, 3)
  @IsPositive()
  cvv: string;
}
