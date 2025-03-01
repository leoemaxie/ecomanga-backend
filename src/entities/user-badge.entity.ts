import { Entity, ManyToOne, OneToOne } from '@mikro-orm/core';
import { Base } from './base.entity';
import { Badge, User } from '.';

@Entity()
export class UserBadge extends Base {
  @OneToOne()
  badge: Badge

  @ManyToOne()
  user: User;
}
