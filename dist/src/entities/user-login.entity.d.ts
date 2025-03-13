import { Base } from './base.entity';
import { LoginDevice, User } from '.';
export declare class UserLogin extends Base {
    lastLogin?: Date;
    lastLoginIp?: string;
    lastLoginLocation?: string;
    sessions: LoginDevice;
    user: User;
}
