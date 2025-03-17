import { EventArgs } from '@mikro-orm/core';
import { Base } from './base.entity';
import { User } from './user.entity';
export declare class PaymentMethod extends Base {
    cardHolder: string;
    cardNumber: string;
    cvv: string;
    serializedCardNumber: string;
    expirationDate: string;
    user: User;
    constructor(partial: Partial<PaymentMethod>);
    hashCardNumber(args: EventArgs<PaymentMethod>): Promise<void>;
    verifyCardNumber(cardNumber: string): Promise<boolean>;
    private serializeCardNumber;
}
