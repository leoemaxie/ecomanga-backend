import { ConfigService } from '@nestjs/config';
import { EntityManager } from '@mikro-orm/postgresql';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { User } from '../entities';
import { HelperService } from 'src/common/services';
import { CreateUserDto, GetUserDto, UpdateUserDto, UserQueryDto } from './dto';
import { FileUploadResponseDto } from 'src/common/dto';
export declare class UserService {
    private readonly eventEmitter;
    private readonly em;
    private readonly hs;
    private readonly configService;
    constructor(eventEmitter: EventEmitter2, em: EntityManager, hs: HelperService, configService: ConfigService);
    create(dto: CreateUserDto): Promise<GetUserDto>;
    findOne(userId: string): Promise<GetUserDto>;
    createSocialUser(user: any): Promise<User>;
    update(userId: string, user: User, updateUserDto: UpdateUserDto): Promise<User>;
    remove(userId: string, user: User): Promise<void>;
    findDuplicateFields(fields: Partial<Record<keyof User, string>>): Promise<string[]>;
    findById(userId: string): Promise<User>;
    private findByProperty;
    findByUsername(username: string): Promise<User>;
    findByEmail(email: string): Promise<User>;
    findAll(query: UserQueryDto): Promise<import("@mikro-orm/postgresql").Loaded<User, never, import("@mikro-orm/postgresql").PopulatePath.ALL, never>[]>;
    uploadPicture(user: User, file: Express.Multer.File): Promise<FileUploadResponseDto>;
    removePicture(user: User): Promise<void>;
    login(user: User, deviceId?: number): Promise<User>;
}
