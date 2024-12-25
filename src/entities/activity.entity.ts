import { Entity, Property } from '@mikro-orm/core';
import { Base } from './base.entity';

@Entity()
export class Activity extends Base {
  @Property()
  name!: string;

  @Property()
  description!: string;

  @Property()
  priority?: Priority = Priority.LOW;
}

enum Priority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
}
