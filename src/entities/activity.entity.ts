import { Entity, Enum, ManyToOne, Property } from '@mikro-orm/core';
import { Base } from './base.entity';
import { User } from './user.entity';
import { Priority } from '../common/constants';

@Entity()
export class Activity extends Base {
  @Property()
  name!: string;

  @Property()
  description!: string;

  @Enum(() => Priority)
  priority?: Priority = Priority.LOW;

  @ManyToOne({ deleteRule: 'cascade', hidden: true })
  user!: User;

  constructor(partial: Partial<Activity>) {
    super();
    Object.assign(this, partial);
  }
}
