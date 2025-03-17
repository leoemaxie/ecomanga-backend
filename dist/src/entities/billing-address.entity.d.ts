import { Base } from './base.entity';
import { Address, User } from '.';
export declare class BillingAddress extends Base {
    address: Address;
    user: User;
    constructor(address: Address, user: User);
}
