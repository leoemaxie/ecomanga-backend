import { Entity, ManyToMany, ManyToOne, Property } from '@mikro-orm/core';
import { Base } from './base.entity';
import { User } from './user.entity';

@Entity()
export class Reply extends Base {
  @Property({ type: 'text' })
  content!: string;

  @ManyToOne()
  user!: User;
}
