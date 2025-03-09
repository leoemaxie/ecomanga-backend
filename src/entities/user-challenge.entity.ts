import { Entity, ManyToOne, Property } from '@mikro-orm/core';
import { Base } from './base.entity';
import { User } from './user.entity';

@Entity()
export class UserChallenge extends Base {
  @Property()
  challengeId!: string;

  @Property()
  completed!: boolean;

  @ManyToOne()
  user!: User;
}
