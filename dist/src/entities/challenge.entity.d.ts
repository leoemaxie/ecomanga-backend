import { Base } from './base.entity';
import { User } from './user.entity';
export declare class Challenge extends Base {
    name: string;
    description: string;
    images?: string;
    points: number;
    creator: User;
    constructor(challenge?: Partial<Challenge>);
}
