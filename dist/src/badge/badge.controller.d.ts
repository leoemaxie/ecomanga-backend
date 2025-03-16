import { BadgeQueryDto, CreateBadgeDto, UpdateBadgeDto } from './dto';
import { BadgeService } from './badge.service';
import { User as UserEntity } from 'src/entities';
export declare class BadgeController {
    private readonly badgeService;
    constructor(badgeService: BadgeService);
    findAssignable(query: BadgeQueryDto): Promise<import("src/entities").Badge[]>;
    create(user: UserEntity, createBadgeDto: CreateBadgeDto): Promise<import("src/entities").Badge>;
    update(id: number, userId: number, updateBadgeDto: UpdateBadgeDto): Promise<import("src/entities").Badge>;
    findOne(id: number, userId: number): Promise<import("src/entities").Badge>;
    findAll(userId: number, query: BadgeQueryDto): Promise<import("src/entities").Badge[]>;
    remove(id: number, userId: number): Promise<void>;
    removeAll(userId: number): Promise<void>;
}
