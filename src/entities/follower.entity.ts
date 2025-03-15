import { Entity, ManyToOne } from '@mikro-orm/core';
import { Base } from './base.entity';
import { User } from './user.entity';

@Entity()
export class Follower extends Base {
  @ManyToOne()
  follower!: User;

  constructor(follower: User) {
    super();
    this.follower = follower;
  }
}
