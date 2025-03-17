export class GetPaymentMethodDto {
  id: number;
  cardName: string;
  cardNumber: string; // Serialized card number
  expirationDate: string;
  createdAt: Date;
  updatedAt: Date;
}
