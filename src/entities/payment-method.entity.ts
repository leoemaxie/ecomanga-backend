import { Entity, OneToOne, Property } from '@mikro-orm/core';
import { Base } from './base.entity';
import { User } from './user.entity';

@Entity()
export class PaymentMethod extends Base {
  @Property()
  userId!: string;

  @Property()
  cardNumber!: string;

  @Property()
  expirationDate!: string;

  @Property()
  cvv!: string;

  @OneToOne({ entity: () => User, mapToPk: true, fieldName: 'userId' })
  user!: User;
}
