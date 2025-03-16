import { Entity, ManyToOne, Property } from '@mikro-orm/core';
import { Base } from './base.entity';
import { User } from './user.entity';

@Entity()
export class PaymentMethod extends Base {
  @Property()
  cardName!: string;
  
  @Property()
  cardNumber!: string;

  @Property()
  expirationDate!: string;

  @Property()
  cvv!: string;

  @ManyToOne({ hidden: true })
  user!: User;

  constructor(
    user: User,
    cardNumber: string,
    expirationDate: string,
    cvv: string,
  ) {
    super();
    this.user = user;
    this.cardNumber = cardNumber;
    this.expirationDate = expirationDate;
    this.cvv = cvv;
  }
}
