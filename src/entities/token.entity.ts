import { Enum, Entity, Property, ManyToOne } from '@mikro-orm/core';
import * as crypto from 'crypto';
import { Base } from './base.entity';
import { User } from './user.entity';
import { TokenType } from '../common/constants';

@Entity()
export class Token extends Base {
  @Property()
  token?: string = generateToken();

  @Enum()
  type!: TokenType;

  @Property()
  expiresAt!: Date;

  @ManyToOne({ deleteRule: 'cascade' })
  user!: User;

  constructor(
    user: User,
    type: TokenType,
    expiresAt: Date = new Date(Date.now() + 1000 * 60 * 60 * 24),
  ) {
    super();
    this.user = user;
    this.type = type;
    this.expiresAt = expiresAt;
  }
}

function generateToken() {
  const digest = crypto.randomBytes(4).toString('hex');
  return (parseInt(digest, 16) % 1000000).toString().padStart(6, '0');
}
