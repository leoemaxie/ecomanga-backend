import { Entity, ManyToOne, Property } from '@mikro-orm/core';
import { Base } from './base.entity';
import { User } from './user.entity';

@Entity()
export class PaymentMethod extends Base {
  @Property()
  cardNumber!: string;

  @Property()
  expirationDate!: string;

  @Property()
  cvv!: string;

  @ManyToOne(() => User)
  user!: User;

  constructor(
    cardNumber: string,
    expirationDate: string,
    cvv: string,
    user: User,
  ) {
    super();
    this.cardNumber = cardNumber;
    this.expirationDate = expirationDate;
    this.cvv = cvv;
    this.user = user;
  }
}
