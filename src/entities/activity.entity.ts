import { Entity, Enum, ManyToOne, Property } from '@mikro-orm/core';
import { Base } from './base.entity';
import { User } from './user.entity';
import { Priority } from 'src/common/constants';

@Entity()
export class Activity extends Base {
  @Property()
  name!: string;

  @Property()
  description!: string;

  @Enum(() => Priority)
  priority?: Priority = Priority.LOW;

  @ManyToOne()
  user!: User;

  constructor(name: string, description: string, user: User) {
    super();
    this.name = name;
    this.description = description;
    this.user = user;
  }
}
