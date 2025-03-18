import { Collection } from '@mikro-orm/core';
import { Base } from './base.entity';
import { Cart } from './cart.entity';
import { User } from './user.entity';
export declare class Product extends Base {
    name: string;
    description: string;
    price: number;
    image?: string;
    category: string;
    stock: number;
    rating?: number;
    seller: User;
    carts: Collection<Cart, object>;
    constructor(partial: Partial<Product>);
}
