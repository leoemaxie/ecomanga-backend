import { Base } from './base.entity';
import { User } from './user.entity';
import { DeviceType } from '../common/constants';
export declare class LoginDevice extends Base {
    name: string;
    type: DeviceType;
    loginIp: string;
    loginTime: Date;
    loginLocation: string;
    lastLogin: Date;
    user: User;
    constructor(partial: Partial<LoginDevice>);
}
