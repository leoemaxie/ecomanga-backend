import { EntityDTO, FromEntityType, Loaded, SerializeOptions } from '@mikro-orm/core';
import { Base } from './base.entity';
import { User } from './user.entity';
export declare class Follower extends Base {
    follower: User;
    serialize<Entity extends this = this, Naked extends FromEntityType<Entity> = FromEntityType<Entity>, Hint extends string = never, Exclude extends string = never>(options?: SerializeOptions<Naked, Hint, Exclude>): EntityDTO<Loaded<Naked, Hint>>;
    constructor(follower: User);
}
