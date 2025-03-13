import { User as UserEntity } from 'src/entities';
import { UserService } from './user.service';
import { UpdateUserDto, UserQueryDto } from './dto';
export declare class UserController {
    private readonly userService;
    constructor(userService: UserService);
    updateProfile(id: string, user: UserEntity, updateUserDto: UpdateUserDto): Promise<UserEntity>;
    remove(id: string, user: UserEntity): Promise<void>;
    findAll(query: UserQueryDto): Promise<import("@mikro-orm/core").Loaded<UserEntity, never, "username" | "firstName" | "lastName" | "picture" | "role" | "gender" | "joinedAt", never>[]>;
    findOne(id: string): Promise<UserEntity>;
}
