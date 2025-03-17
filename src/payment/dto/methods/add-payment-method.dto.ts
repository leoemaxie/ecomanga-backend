import { IsDateString, Matches, Max, Min } from 'class-validator';

export class AddPaymentMethodDto {
  @Matches(/^[0-9]{16}$/, {
    message: 'Card number must contain exactly 16 digits',
  })
  cardNumber: string;

  @Matches(/^[a-zA-Z ]+$/, {
    message: 'Card holder must contain only letters and spaces',
  })
  cardHolder: string;

  @IsDateString()
  expirationDate: string;

  @Min(100)
  @Max(999)
  cvv: string;
}
