import {
  BeforeCreate,
  BeforeUpdate,
  Collection,
  Entity,
  EventArgs,
  OneToMany,
  Property,
} from '@mikro-orm/core';
import { ApiHideProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { hash, verify } from 'argon2';
import { Base } from './base.entity';
import { SocialAccount } from './social-account.entity';
import { Gender, Role } from '../common/enums';

@Entity()
export class User extends Base {
  @Property({ primary: true, autoincrement: false })
  id?: string = crypto.randomUUID();

  @Property({ unique: true })
  email!: string;

  @Property({ unique: true })
  username!: string;

  @Exclude()
  @ApiHideProperty()
  @Property({ nullable: true, hidden: true })
  password?: string;

  @Property({ nullable: true })
  firstName?: string;

  @Property({ nullable: true })
  lastName?: string;

  @Property({ unique: true })
  phoneNo?: string;

  @Property({ nullable: true })
  picture?: string;

  @Property({ default: Role.USER })
  role?: Role = Role.USER;

  @Property({ default: 0 })
  balance?: number = 0;

  @Property({ nullable: true, type: 'string' })
  gender?: Gender;

  @Property({ nullable: true })
  dob?: Date;

  @Property({ default: true })
  isActive?: boolean = true;

  @Property({ default: false })
  isVerified?: boolean = false;

  constructor(partial: Partial<User>) {
    super();
    Object.assign(this, partial);
  }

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
}
