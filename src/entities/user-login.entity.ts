import { Entity, ManyToOne, Property } from '@mikro-orm/core';
import { Base } from './base.entity';
import { LoginDevice, User } from '.';

@Entity()
export class UserLogin extends Base {
    @Property()
    lastLogin?: Date;

    @Property()
    lastLoginIp?: string;

    @Property()
    lastLoginLocation?: string;

    @ManyToOne()
    sessions!: LoginDevice;

    @ManyToOne({ deleteRule: 'cascade' })
    user!: User;
}
