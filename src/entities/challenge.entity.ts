import {
  Collection,
  Entity,
  OneToMany,
  ManyToOne,
  Property,
} from '@mikro-orm/core';
import { Base } from './base.entity';
import { Comment } from './comment.entity';
import { User } from './user.entity';

@Entity()
export class Challenge extends Base {
  @Property()
  name!: string;

  @Property({ type: 'text', lazy: true })
  description!: string;

  @Property()
  image?: string;

  @Property()
  points!: number;

  @ManyToOne({
    serializer: (user) => user.username,
  })
  creator!: User;

  // @OneToMany(Comment, (comment) => comment.targetId)
  // comments = new Collection<Comment>(this);

  constructor(challenge: Partial<Challenge> = {}) {
    super();
    Object.assign(this, challenge);
  }
}
