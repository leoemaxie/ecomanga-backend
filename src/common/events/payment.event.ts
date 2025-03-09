import { Payment } from 'src/entities';

export class PaymentCompletedEvent {
  constructor(public readonly payment: Payment) {}
}
