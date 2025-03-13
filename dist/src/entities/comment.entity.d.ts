import { Base } from './base.entity';
import { User } from './user.entity';
export declare class Comment extends Base {
    id?: bigint;
    targetId: number | string;
    parentId?: number | string;
    content: string;
    user: User;
    constructor(user: User, content: string, targetId: number | string, parentId?: number | string);
}
