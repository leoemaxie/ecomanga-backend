import { Collection } from '@mikro-orm/core';
import { Base } from './base.entity';
import { Address, Order, User } from '.';
export declare class ShippingAddress extends Base {
    address: Address;
    user: User;
    orders: Collection<Order, object>;
    constructor(address: Address, user: User);
}
