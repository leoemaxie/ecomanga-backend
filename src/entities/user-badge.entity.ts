import { Entity, ManyToOne, OneToOne, Property } from '@mikro-orm/core';
import { Base } from './base.entity';
import { Badge, User } from '.';

@Entity()
export class UserBadge extends Base {
  @OneToOne()
  badge: Badge;

  @ManyToOne()
  user: User;

  @Property()
  visible?: boolean = true;

  constructor(user: User, badge: Badge) {
    super();
    this.user = user;
    this.badge = badge;
  }
}
