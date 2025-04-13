import { Payment } from 'src/entities';
export declare class PaymentCompletedEvent {
    readonly payment: Payment;
    constructor(payment: Payment);
}
