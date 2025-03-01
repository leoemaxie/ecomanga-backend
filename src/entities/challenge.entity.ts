import { Collection, Entity, OneToMany, Property } from '@mikro-orm/core';
import { Base } from './base.entity';
import { Comment } from './comment.entity';

@Entity()
export class Challenge extends Base {
  @Property()
  name!: string;

  @Property({ type: 'text', lazy: true })
  description!: string;

  @Property()
  images?: string;

  @Property()
  points!: number;

  // @OneToMany(Comment, (comment) => comment.targetId)
  // comments = new Collection<Comment>(this);
}
