import { Base } from './base.entity';
import { User } from './user.entity';
export declare class UserChallenge extends Base {
    challengeId: string;
    completed: boolean;
    user: User;
}
