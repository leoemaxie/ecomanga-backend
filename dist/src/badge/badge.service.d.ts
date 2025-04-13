import { EntityManager } from '@mikro-orm/postgresql';
import { Badge, User } from 'src/entities';
import { BadgeQueryDto, CreateBadgeDto, UpdateBadgeDto } from './dto';
import { FileService } from 'src/common/services';
export declare class BadgeService {
    private readonly em;
    private readonly fs;
    constructor(em: EntityManager, fs: FileService);
    create(dto: CreateBadgeDto, user: User): Promise<Badge>;
    update(id: number, userId: number, dto: UpdateBadgeDto): Promise<Badge>;
    findOne(id: number, userId: number): Promise<Badge>;
    updateIcon(id: number, userId: number, file: Express.Multer.File): Promise<import("../common/dto").FileUploadResponseDto>;
    removeIcon(id: number, userId: number): Promise<void>;
    findAll(userId: number, query: BadgeQueryDto): Promise<Badge[]>;
    findAssignable(query: BadgeQueryDto): Promise<Badge[]>;
    assign(id: number, userId: number, assigneeId: number): Promise<void>;
    unassign(id: number, userId: number, assigneeId: number): Promise<void>;
    remove(id: number, userId: number): Promise<void>;
    removeAll(userId: number): Promise<void>;
}
