import {
  BeforeCreate,
  BeforeUpdate,
  Collection,
  Entity,
  EventArgs,
  OneToMany,
  Property,
} from '@mikro-orm/core';
import { hash, verify } from 'argon2';
import { Exclude } from 'class-transformer';
import { Base } from './base.entity';
import { SocialAccount } from './social-account.entity';
import { Role } from '../common/enums/role.enum';

@Entity()
export class User extends Base {
  @Property({ primary: true, autoincrement: false })
  id?: string = crypto.randomUUID();

  @Property({ unique: true })
  email!: string;

  @Property({ nullable: true, hidden: true })
  @Exclude()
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
