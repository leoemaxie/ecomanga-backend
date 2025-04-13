import { Collection } from '@mikro-orm/core';
import { Base } from './base.entity';
import { User } from './user.entity';
import { Product } from './product.entity';
import { CartStatus } from '../common/constants';
export declare class Cart extends Base {
    quantity: number;
    totalPrice?: number;
    status: CartStatus;
    user: User;
    products: Collection<Product, object>;
    total(): number;
    constructor(partial: Partial<Cart>);
}
