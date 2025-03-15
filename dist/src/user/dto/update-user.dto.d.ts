import { CreateUserDto } from './create-user.dto';
import { Gender } from 'src/common/constants';
declare const UpdateUserDto_base: import("@nestjs/common").Type<Partial<Omit<CreateUserDto, "email" | "username" | "password">>>;
export declare class UpdateUserDto extends UpdateUserDto_base {
    dob: Date;
    gender: Gender;
}
export {};
