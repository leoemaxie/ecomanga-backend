import { Base } from './base.entity';
import { Badge, User } from '.';
export declare class UserBadge extends Base {
    badge: Badge;
    user: User;
    visible?: boolean;
    constructor(user: User, badge: Badge);
}
