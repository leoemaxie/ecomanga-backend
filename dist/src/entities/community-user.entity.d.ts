import { Base } from './base.entity';
import { CommunityRole } from '../common/constants';
import { Community, User } from '.';
export declare class CommunityUser extends Base {
    role?: CommunityRole;
    user: User;
    community: Community;
}
