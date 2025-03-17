import {
  BeforeCreate,
  BeforeUpdate,
  Collection,
  Entity,
  Enum,
  EventArgs,
  ManyToMany,
  OneToMany,
  OneToOne,
  PrimaryKey,
  Property,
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
export class User {
  @ApiHideProperty()
  @PrimaryKey({ autoincrement: true, hidden: true })
  id?: number;

  @Property({ type: 'uuid', index: true })
  userId?: string = crypto.randomUUID();

  @Property({ unique: true })
  email!: string;

  @Property({ unique: true, length: 30, groups: ['public'] })
  username!: string;

  @Exclude()
  @ApiHideProperty()
  @Property({ hidden: true })
  password?: string;

  @Property({ length: 50, groups: ['public'] })
  firstName?: string;

  @Property({ length: 50, groups: ['public'] })
  lastName?: string;

  @Property({ length: 15, unique: true })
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

  @OneToOne(() => BillingAddress, (ba) => ba.user, {
    lazy: true,
    orphanRemoval: true,
  })
  billingAddress?: BillingAddress;

  @OneToMany(() => ShippingAddress, (sa) => sa.user, {
    lazy: true,
    orphanRemoval: true,
  })
  shippingAddresses = new Collection<ShippingAddress>(this);

  @OneToMany(() => UserBadge, (ub) => ub.user)
  badges = new Collection<UserBadge>(this);

  @ManyToMany({ lazy: true })
  communities = new Collection<CommunityUser>(this);

  @OneToMany(() => Follower, (f) => f.follower, {
    lazy: true,
    orphanRemoval: true,
  })
  followers = new Collection<Follower>(this);

  @OneToMany(() => Follower, (f) => f.follower, {
    lazy: true,
    orphanRemoval: true,
  })
  following = new Collection<Follower>(this);

  @OneToMany(() => SocialAccount, (sa) => sa.user, {
    lazy: true,
    orphanRemoval: true,
  })
  socialAccounts = new Collection<SocialAccount>(this);

  @OneToMany(() => UserChallenge, (uc) => uc.user, {
    lazy: true,
    orphanRemoval: true,
  })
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
