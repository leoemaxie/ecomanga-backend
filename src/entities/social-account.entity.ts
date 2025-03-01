import { Entity, ManyToOne, Property } from '@mikro-orm/core';
import { Base } from './base.entity';
import { User } from './user.entity';

@Entity()
export class SocialAccount extends Base {
  @Property()
  providerId!: string;

  @Property()
  provider!: string;

  @ManyToOne(() => User)
  user!: User;

  constructor(providerId: string, provider: string, user: User) {
    super();
    this.providerId = providerId;
    this.provider = provider;
    this.user = user;
  }
}
