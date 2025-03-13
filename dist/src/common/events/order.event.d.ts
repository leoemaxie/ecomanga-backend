import { Order } from 'src/entities';
export declare class OrderCreatedEvent {
    readonly order: Order;
    constructor(order: Order);
}
export declare class OrderDeletedEvent {
    readonly order: Order;
    constructor(order: Order);
}
export declare class OrderCompletedEvent {
    readonly order: Order;
    constructor(order: Order);
}
