import { Post } from './post.entity';
import { User } from './user.entity';
import { Community } from './community.entity';
export declare class CommunityPost extends Post {
    community: Community;
    constructor(title: string, content: string, user: User, community: Community);
}
