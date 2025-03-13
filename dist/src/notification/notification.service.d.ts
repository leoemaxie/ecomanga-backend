import { EntityManager } from '@mikro-orm/postgresql';
import { EventEmitter2 } from '@nestjs/event-emitter';
export declare class NotificationService {
    private readonly em;
    private readonly eventEmitter;
    constructor(em: EntityManager, eventEmitter: EventEmitter2);
    findAll(): string;
    findOne(id: number): string;
    remove(id: number): string;
}
