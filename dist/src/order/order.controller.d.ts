import { OrderService } from './order.service';
import { CreateOrderDto } from './dto';
import { User as UserEntity } from 'src/entities';
export declare class OrderController {
    private readonly orderService;
    constructor(orderService: OrderService);
    create(user: UserEntity, dto: CreateOrderDto): Promise<import("src/entities").Order>;
}
