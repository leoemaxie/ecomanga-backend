import { CreateCommunityDto, CommunityQueryDto, UpdateCommunityDto } from './dto';
import { Community, User as UserEntity } from 'src/entities';
import { CommunityService } from './community.service';
export declare class CommunityController {
    private readonly communityService;
    constructor(communityService: CommunityService);
    findAll(query: CommunityQueryDto): Promise<Community[]>;
    findOne(id: number): Promise<Community>;
    update(id: number, userId: number, updateCommunityDto: UpdateCommunityDto): Promise<Community>;
    remove(id: number, userId: number): Promise<void>;
    removeAll(userId: number): Promise<void>;
    create(user: UserEntity, createCommunityDto: CreateCommunityDto): Promise<Community>;
    join(id: number, user: UserEntity): Promise<Community>;
    leave(id: number, user: UserEntity): Promise<Community>;
    getMembers(id: number): Promise<UserEntity[]>;
    getMember(id: number, userId: number): Promise<UserEntity>;
}
