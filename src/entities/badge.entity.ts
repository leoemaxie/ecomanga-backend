import { Entity, ManyToOne, Property } from '@mikro-orm/core';
import { Base } from './base.entity';
import { User } from './user.entity';
import { Role } from '../common/constants';

@Entity()
export class Badge extends Base {
  @Property()
  name!: string;

  @Property()
  icon?: string;

  @Property({ type: 'text' })
  description!: string;

  @ManyToOne({
    deleteRule: 'set null',
    check: 'role = ADMIN',
    serializer: (issuer: User) => issuer.userId,
  })
  issuer!: User;

  constructor(dto: Partial<Badge>) {
    super();
    Object.assign(this, dto);
  }
}
