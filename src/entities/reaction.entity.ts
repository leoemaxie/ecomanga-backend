import { Entity, ManyToOne, Property } from '@mikro-orm/core';
import { Base } from './base.entity';
import { Post } from './post.entity';
import { User } from './user.entity';

@Entity()
export class Reaction extends Base {
  @Property()
  userId!: string;

  @Property()
  postId!: string;

  @Property()
  type!: string;

  @ManyToOne({ entity: () => Post, fieldName: 'postId' })
  post!: Post;

  @ManyToOne({ entity: () => User, fieldName: 'userId' })
  user!: User;
}
