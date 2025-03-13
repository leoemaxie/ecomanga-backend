import { EntityManager } from '@mikro-orm/postgresql';
import { Community, User } from 'src/entities';
import { CreateCommunityDto, CommunityQueryDto, UpdateCommunityDto } from './dto';
import { HelperService } from 'src/common/services';
export declare class CommunityService {
    private readonly em;
    private readonly hs;
    constructor(em: EntityManager, hs: HelperService);
    create(dto: CreateCommunityDto, user: User): Promise<Community>;
    update(id: number, userId: number, dto: UpdateCommunityDto): Promise<Community>;
    findOne(id: number): Promise<Community>;
    findAll(query: CommunityQueryDto): Promise<Community[]>;
    remove(id: number, userId: number): Promise<void>;
    removeAll(userId: number): Promise<void>;
    join(id: number, user: User): Promise<Community>;
    leave(id: number, user: User): Promise<Community>;
    getMembers(id: number): Promise<User[]>;
    getMember(id: number, userId: number): Promise<User>;
    getCommunities(userId: number): Promise<Community[]>;
}
