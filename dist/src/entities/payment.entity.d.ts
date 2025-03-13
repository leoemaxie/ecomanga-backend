import { Base } from './base.entity';
import { PaymentMethod, User } from '.';
export declare class Payment extends Base {
    amount: number;
    currency: string;
    user: User;
    paymentMethod: PaymentMethod;
    constructor(partial: Partial<Payment>);
}
