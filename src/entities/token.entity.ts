import {
  Enum,
  Entity,
  Property,
  ManyToOne,
  BeforeCreate,
} from '@mikro-orm/core';
import * as crypto from 'crypto';
import * as argon2 from 'argon2';
import { Base } from './base.entity';
import { User } from './user.entity';
import { TokenType } from '../common/constants';

@Entity()
export class Token extends Base {
  @Property()
  otp?: string = this.generateOtp();

  @Enum()
  type!: TokenType;

  @Property()
  count?: number = 1;

  @Property({ persist: false })
  numericOtp?: string = this.otp;

  @Property()
  expiresAt?: Date;

  @ManyToOne({ deleteRule: 'cascade' })
  user!: User;

  private generateOtp() {
    const digest = crypto.randomBytes(4).toString('hex');
    return (parseInt(digest, 16) % 1000000).toString().padStart(6, '0');
  }

  @BeforeCreate()
  async hashOtp() {
    if (this.otp) {
      this.otp = await argon2.hash(this.numericOtp);
    }
  }

  async verifyOtp(otp: string) {
    return argon2.verify(this.otp, otp);
  }

  formatExpiresAt({
    year = 'numeric' as 'numeric' | '2-digit',
    month = 'long' as 'numeric' | '2-digit' | 'long' | 'short' | 'narrow',
    day = 'numeric' as 'numeric' | '2-digit',
    hour = 'numeric' as 'numeric' | '2-digit',
    minute = 'numeric' as 'numeric' | '2-digit',
    hour12 = true,
  }) {
    return new Date(this.expiresAt).toLocaleString('en-US', {
      year,
      month,
      day,
      hour,
      minute,
      hour12,
    });
  }

  constructor(partial: Partial<Token>) {
    super();
    this.expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 3);
    Object.assign(this, partial);
  }
}
