import { EntityManager } from '@mikro-orm/postgresql';
import { Community, User } from 'src/entities';
import { CreateCommunityDto, CommunityQueryDto, UpdateCommunityDto } from './dto';
import { FileService } from 'src/common/services';
export declare class CommunityService {
    private readonly em;
    private readonly fs;
    constructor(em: EntityManager, fs: FileService);
    create(dto: CreateCommunityDto, user: User): Promise<Community>;
    update(id: number, userId: number, dto: UpdateCommunityDto): Promise<Community>;
    findOne(id: number): Promise<Community>;
    findAll(query: CommunityQueryDto): Promise<Community[]>;
    updateImage(id: number, userId: number, image: Express.Multer.File): Promise<import("../common/dto").FileUploadResponseDto>;
    removeImage(id: number, userId: number): Promise<void>;
    remove(id: number, userId: number): Promise<void>;
    removeAll(userId: number): Promise<void>;
    join(id: number, user: User): Promise<Community>;
    leave(id: number, user: User): Promise<void>;
    getMembers(id: number): Promise<User[]>;
    getMember(id: number, userId: number): Promise<User>;
    getCommunities(userId: number): Promise<Community[]>;
}
