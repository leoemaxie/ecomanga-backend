import { EntityManager } from '@mikro-orm/postgresql';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { HelperService } from 'src/common/services';
import { Order, User } from 'src/entities';
import { CreateOrderDto } from './dto';
export declare class OrderService {
    private readonly em;
    private readonly hs;
    private readonly eventEmitter;
    constructor(em: EntityManager, hs: HelperService, eventEmitter: EventEmitter2);
    create(dto: CreateOrderDto, user: User): Promise<Order>;
}
