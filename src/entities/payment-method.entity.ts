import {
  BeforeCreate,
  BeforeUpdate,
  Entity,
  EventArgs,
  ManyToOne,
  Property,
} from '@mikro-orm/core';
import * as argon2 from 'argon2';
import { Base } from './base.entity';
import { User } from './user.entity';

@Entity()
export class PaymentMethod extends Base {
  @Property()
  cardHolder: string;

  @Property({ hidden: true })
  cardNumber: string;

  @Property({ hidden: true })
  cvv: string;

  @Property({ serializedName: 'cardNumber' })
  serializedCardNumber: string;

  @Property()
  expirationDate: string;

  @ManyToOne({ hidden: true })
  user: User;

  constructor(partial: Partial<PaymentMethod>) {
    super();
    Object.assign(this, partial);
  }

  @BeforeCreate()
  @BeforeUpdate()
  async hashCardNumber(args: EventArgs<PaymentMethod>): Promise<void> {
    const cardNumber = args.changeSet?.payload.cardNumber;

    if (cardNumber) {
      this.serializedCardNumber = this.serializeCardNumber(cardNumber);
      this.cardNumber = await argon2.hash(cardNumber);
    }
  }

  async verifyCardNumber(cardNumber: string): Promise<boolean> {
    return argon2.verify(this.cardNumber, cardNumber);
  }

  private serializeCardNumber(cardNumber: string): string {
    return cardNumber.replace(/\d(?=\d{4})/g, '*');
  }
}
