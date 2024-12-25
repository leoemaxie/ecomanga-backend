import { Entity, ManyToOne, OneToOne, Property } from '@mikro-orm/core';
import { Base } from './base.entity';
import { Post } from './post.entity';
import { User } from './user.entity';

@Entity()
export class Comment extends Base {
  @Property()
  userId!: string;

  @Property()
  postId!: string;

  @Property()
  content!: string;
}
