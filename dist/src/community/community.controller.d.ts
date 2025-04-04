import { CreateCommunityDto, CommunityQueryDto, UpdateCommunityDto } from './dto';
import { User as UserEntity } from 'src/entities';
import { CommunityService } from './community.service';
import { FileUploadResponseDto } from 'src/common/dto';
export declare class CommunityController {
    private readonly communityService;
    constructor(communityService: CommunityService);
    create(user: UserEntity, createCommunityDto: CreateCommunityDto): Promise<import("src/entities").Community>;
    findAll(query: CommunityQueryDto): Promise<import("src/entities").Community[]>;
    findOne(id: number): Promise<import("src/entities").Community>;
    update(id: number, userId: number, updateCommunityDto: UpdateCommunityDto): Promise<import("src/entities").Community>;
    remove(id: number, userId: number): Promise<void>;
    removeAll(userId: number): Promise<void>;
    updatePicture(id: number, userId: number, file: Express.Multer.File): Promise<FileUploadResponseDto>;
    removePostImage(id: number, userId: number): Promise<void>;
    join(id: number, user: UserEntity): Promise<import("src/entities").Community>;
    leave(id: number, user: UserEntity): Promise<void>;
    getMembers(id: number): Promise<UserEntity[]>;
    getMember(id: number, userId: number): Promise<UserEntity>;
}
