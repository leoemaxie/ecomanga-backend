import { Entity, EntityDTO, FromEntityType, Loaded, ManyToOne, SerializeOptions } from '@mikro-orm/core';
import { Base } from './base.entity';
import { User } from './user.entity';

@Entity()
export class Follower extends Base {
  @ManyToOne({
    serializer: (user: User) => {
      return {
        username: user.username,
        firstName: user.firstName,
        lastName: user.lastName,
        picture: user.picture,
      };
    }
  })
  follower!: User;

  serialize<Entity extends this = this, Naked extends FromEntityType<Entity> = FromEntityType<Entity>, Hint extends string = never, Exclude extends string = never>(options?: SerializeOptions<Naked, Hint, Exclude>): EntityDTO<Loaded<Naked, Hint>> {
    super.serialize(options);
    return {
      createdAt: this.createdAt,
    } as EntityDTO<Loaded<Naked, Hint>>;
  }

  constructor(follower: User) {
    super();
    this.follower = follower;
  }
}
