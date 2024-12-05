import { Entity, Property } from '@mikro-orm/core';
import { Base } from './base.entity';

@Entity()
export class User extends Base {
  id?: string = crypto.randomUUID();

  @Property()
  email!: string;

  @Property()
  password!: string;

  @Property({ nullable: true })
  firstName?: string;

  @Property({ nullable: true })
  lastName?: string;

  @Property({ nullable: true })
  phoneNo?: string;

  @Property({ nullable: true })
  picture?: string;

  @Property({ nullable: true })
  dob?: Date;

  @Property({ default: true })
  isActive?: boolean = true;
}
