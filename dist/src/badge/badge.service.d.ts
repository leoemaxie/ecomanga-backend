import { EntityManager } from '@mikro-orm/postgresql';
import { Badge, User } from 'src/entities';
import { BadgeQueryDto, CreateBadgeDto, UpdateBadgeDto } from './dto';
import { HelperService } from 'src/common/services';
export declare class BadgeService {
    private readonly em;
    private readonly hs;
    constructor(em: EntityManager, hs: HelperService);
    create(dto: CreateBadgeDto, user: User): Promise<Badge>;
    update(id: number, userId: number, dto: UpdateBadgeDto): Promise<Badge>;
    findOne(id: number, userId: number): Promise<Badge>;
    findAll(userId: number, query: BadgeQueryDto): Promise<Badge[]>;
    findAssignable(query: BadgeQueryDto): Promise<Badge[]>;
    remove(id: number, userId: number): Promise<void>;
    removeAll(userId: number): Promise<void>;
}
