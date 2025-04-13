import { Base } from './base.entity';
import { User } from './user.entity';
export declare class SocialAccount extends Base {
    providerId: string;
    provider: string;
    user: User;
    constructor(providerId: string, provider: string, user: User);
}
