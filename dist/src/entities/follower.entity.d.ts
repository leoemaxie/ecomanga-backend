import { Base } from './base.entity';
import { User } from './user.entity';
export declare class Follower extends Base {
    follower: User;
    following: User;
    constructor(follower: User, following: User);
}
