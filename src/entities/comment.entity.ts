import {
  Entity,
  ManyToOne,
  Property,
} from '@mikro-orm/core';
import { Base } from './base.entity';
import { Reaction } from './reaction.entity';
import { User } from './user.entity';
import { Challenge, Post, Product } from '.';
import { Activity } from './activity.entity';

@Entity()
export class Comment extends Base {
  id?: bigint = BigInt(1);

  @Property()
  targetId!: number | string;

  @Property({ nullable: true })
  parentId?: number | string;

  @Property({ type: 'text' })
  content!: string;

  @ManyToOne(() => User)
  user!: User;

  // @OneToMany(() => Reaction, (reaction) => reaction.targetId)
  // reactions = new Collection<Reaction>(this);

  constructor(
    user: User,
    content: string,
    targetId: number | string,
    parentId?: number | string,
  ) {
    super();
    this.user = user;
    this.content = content;
    this.targetId = targetId;
    this.parentId = parentId;
  }
}

type Target = Comment | Post | Product | Challenge | Activity;