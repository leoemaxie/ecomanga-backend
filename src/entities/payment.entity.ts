import { Entity, ManyToOne, Property } from '@mikro-orm/core';
import { Base } from './base.entity';
import { PaymentMethod, User } from '.';

@Entity()
export class Payment extends Base {
  @Property()
  amount!: number;

  @Property()
  currency!: string;

  @ManyToOne()
  user!: User;

  @ManyToOne()
  paymentMethod!: PaymentMethod;

  constructor(partial: Partial<Payment>) {
    super();
    Object.assign(this, partial);
  }
}
