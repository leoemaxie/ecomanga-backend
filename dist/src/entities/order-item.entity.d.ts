import { Base } from './base.entity';
import { Order, Product } from '.';
export declare class OrderItem extends Base {
    order: Order;
    product: Product;
    quantity: number;
    price: number;
    constructor(partial: Partial<OrderItem>);
}
