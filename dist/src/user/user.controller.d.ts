import { User as UserEntity } from 'src/entities';
import { UserService } from './user.service';
import { GetUserDto, UpdateUserDto, UserQueryDto } from './dto';
export declare class UserController {
    private readonly userService;
    constructor(userService: UserService);
    updateProfile(id: string, user: UserEntity, updateUserDto: UpdateUserDto): Promise<GetUserDto>;
    remove(id: string, user: UserEntity): Promise<void>;
    findAll(query: UserQueryDto): Promise<import("@mikro-orm/core").Loaded<UserEntity, never, import("@mikro-orm/core").PopulatePath.ALL, never>[]>;
    findOne(id: string): Promise<GetUserDto>;
}
