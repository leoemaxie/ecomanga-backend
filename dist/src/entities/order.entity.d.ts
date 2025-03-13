import { Collection } from '@mikro-orm/core';
import { Base } from './base.entity';
import { OrderItem, PaymentMethod, ShippingAddress, User } from '.';
import { OrderStatus } from '../common/constants';
export declare class Order extends Base {
    user: User;
    totalPrice: number;
    status?: OrderStatus;
    paymentMethod: PaymentMethod;
    items: Collection<OrderItem, object>;
    shippingAddress: ShippingAddress;
    constructor(partial: Partial<Order>);
}
