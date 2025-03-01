import {
  Entity,
  ManyToOne,
} from '@mikro-orm/core';
import { Base } from './base.entity';
import { User } from './user.entity';

@Entity()
export class Follower extends Base {
  @ManyToOne()
  follower!: User;

  @ManyToOne()
  following!: User;

  constructor(follower: User, following: User) {
    super();
    this.follower = follower;
    this.following = following;
  }
}
