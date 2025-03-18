import { Collection } from '@mikro-orm/core';
import { Base } from './base.entity';
import { User } from './user.entity';
import { CommunityType } from '../common/constants';
export declare class Community extends Base {
    name: string;
    description: string;
    image?: string;
    type: CommunityType;
    rating?: number;
    creator: User;
    members: Collection<User, object>;
    constructor(partial: Partial<Community>);
}
