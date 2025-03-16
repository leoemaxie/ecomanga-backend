import { Base } from './base.entity';
import { User } from './user.entity';
export declare class PaymentMethod extends Base {
    cardName: string;
    cardNumber: string;
    expirationDate: string;
    cvv: string;
    user: User;
    constructor(user: User, cardNumber: string, expirationDate: string, cvv: string);
}
