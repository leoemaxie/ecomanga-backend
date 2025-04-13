import { Base } from './base.entity';
import { User } from './user.entity';
export declare class Challenge extends Base {
    name: string;
    description: string;
    image?: string;
    points: number;
    creator: User;
    constructor(challenge?: Partial<Challenge>);
}
