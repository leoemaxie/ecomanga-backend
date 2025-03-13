import { Base } from './base.entity';
import { User } from './user.entity';
export declare class Post extends Base {
    slug?: string;
    title: string;
    description?: string;
    content: string;
    image?: string;
    author: User;
    constructor(title: string, content: string, user: User);
}
