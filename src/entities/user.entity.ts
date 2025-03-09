import {
  BeforeCreate,
  BeforeUpdate,
  Collection,
  Entity,
  Enum,
  EventArgs,
  ManyToMany,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryKey,
  Property,
  Unique,
} from '@mikro-orm/core';
import { ApiHideProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { hash, verify } from 'argon2';
import { Gender, Role } from '../common/constants';
import {
  BillingAddress,
  CommunityUser,
  Follower,
  ShippingAddress,
  SocialAccount,
  UserBadge,
  UserChallenge,
} from '.';

@Entity()
@Unique({ properties: ['email', 'username', 'phoneNo', 'userId'] })
export class User {
  @PrimaryKey({ autoincrement: true, hidden: true })
  id?: number;

  @Property({ type: 'uuid' })
  userId?: string = crypto.randomUUID();

  @Property()
  email!: string;

  @Property({ length: 30, groups: ['public'] })
  username!: string;

  @Exclude()
  @ApiHideProperty()
  @Property({ hidden: true })
  password?: string;

  @Property({ length: 50, groups: ['public'] })
  firstName?: string;

  @Property({ length: 50, groups: ['public'] })
  lastName?: string;

  @Property({ length: 15 })
  phoneNo?: string;

  @Property({ groups: ['public'] })
  picture?: string;

  @Property()
  role?: Role = Role.USER;

  @Property({ type: 'bigint', check: 'balance >= 0' })
  balance?: number = 0;

  @Enum()
  gender?: Gender;

  @Property()
  dob?: Date;

  @Property()
  isBlockedUntil?: Date;

  @Property()
  isVerified?: boolean = false;

  @Property()
  emailVerifiedAt?: Date;

  @Property()
  phoneNoVerifiedAt?: Date;

  @Property({ groups: ['public'] })
  joinedAt = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt = new Date();

  @OneToOne(() => BillingAddress, (ba) => ba.user)
  billingAddress?: BillingAddress;

  @OneToMany(() => ShippingAddress, (sa) => sa.user)
  shippingAddresses = new Collection<ShippingAddress>(this);

  @OneToMany(() => UserBadge, (ub) => ub.user)
  badges = new Collection<UserBadge>(this);

  @ManyToMany()
  communities = new Collection<CommunityUser>(this);

  @OneToMany(() => Follower, (f) => f.follower, { lazy: true })
  followers = new Collection<Follower>(this);

  @OneToMany(() => Follower, (f) => f.following, { lazy: true })
  following = new Collection<Follower>(this);

  @OneToMany(() => SocialAccount, (sa) => sa.user)
  socialAccounts = new Collection<SocialAccount>(this);

  @OneToMany(() => UserChallenge, (uc) => uc.user)
  challenges = new Collection<UserChallenge>(this);

  @BeforeCreate()
  @BeforeUpdate()
  async hashPassword(args: EventArgs<User>) {
    const password = args.changeSet?.payload.password;

    if (password) {
      this.password = await hash(password);
    }
  }

  async verifyPassword(password: string) {
    return verify(this.password, password);
  }

  constructor(partial: Partial<User>) {
    Object.assign(this, partial);
  }
}
