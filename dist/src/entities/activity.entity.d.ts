import { Base } from './base.entity';
import { User } from './user.entity';
import { Priority } from '../common/constants';
export declare class Activity extends Base {
    name: string;
    description: string;
    priority?: Priority;
    user: User;
    constructor(partial: Partial<Activity>);
}
