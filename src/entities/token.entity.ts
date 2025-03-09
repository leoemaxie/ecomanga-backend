import { Enum, Entity, Property, ManyToOne } from '@mikro-orm/core';
import * as crypto from 'crypto';
import { Base } from './base.entity';
import { User } from './user.entity';
import { TokenType } from '../common/constants';

@Entity()
export class Token extends Base {
  @Property()
  token?: string = this.generateToken();

  @Property()
  jwt?: string;

  @Enum()
  type!: TokenType;

  @Property()
  count?: number = 0;

  @Property()
  expiresAt!: Date;

  @ManyToOne({ deleteRule: 'cascade' })
  user!: User;

  private generateToken() {
    const digest = crypto.randomBytes(4).toString('hex');
    return (parseInt(digest, 16) % 1000000).toString().padStart(6, '0');
  }

  constructor(
    user: User,
    type: TokenType,
    expiresAt: Date = new Date(Date.now() + 1000 * 60 * 60 * 24),
    jwt?: string,
  ) {
    super();
    this.user = user;
    this.type = type;
    this.jwt = jwt;
    this.expiresAt = expiresAt;
  }
}
