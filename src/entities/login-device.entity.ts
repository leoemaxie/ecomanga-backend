import { Entity, Enum, ManyToOne, Property } from '@mikro-orm/core';
import { Base } from './base.entity';
import { User } from './user.entity';
import { DeviceType } from '../common/constants';

@Entity()
export class LoginDevice extends Base {
  @Property()
  name!: string;

  @Enum(() => DeviceType)
  type!: DeviceType;

  @Property()
  loginIp!: string;

  @Property()
  loginTime!: Date;

  @Property()
  loginLocation!: string;

  @Property()
  lastLogin!: Date;

  @ManyToOne({ deleteRule: 'cascade' })
  user!: User;

  constructor(partial: Partial<LoginDevice>) {
    super();
    Object.assign(this, partial);
  }
}
