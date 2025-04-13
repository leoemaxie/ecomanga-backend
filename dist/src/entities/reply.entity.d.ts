import { Base } from './base.entity';
import { User } from './user.entity';
export declare class Reply extends Base {
    content: string;
    user: User;
}
