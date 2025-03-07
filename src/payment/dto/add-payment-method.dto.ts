import { IsNotEmpty, IsString } from 'class-validator';

export class AddPaymentMethodDto {
    @IsString()
    @IsNotEmpty()
    cardNumber: string;

    @IsString()
    @IsNotEmpty()
    cardHolderName: string;

    @IsString()
    @IsNotEmpty()
    expirationDate: string;

    @IsString()
    @IsNotEmpty()
    cvv: string;
}