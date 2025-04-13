import { Base } from './base.entity';
import { ReactionType } from '../common/constants';
export declare class Reaction extends Base {
    userId: number;
    targetId: number | string;
    type: ReactionType;
    constructor(userId: number, targetId: number | string, type: ReactionType);
}
