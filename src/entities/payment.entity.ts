import { Entity, ManyToOne, Property } from '@mikro-orm/core';
import { Base } from './base.entity';
import { User } from './user.entity';
import { PaymentMethod } from './payment-method.entity';

@Entity()
export class Payment extends Base {
  @Property()
  userId!: string;

  @Property()
  paymentMethodId!: number;

  @Property()
  amount!: number;

  @Property()
  currency!: string;
}
