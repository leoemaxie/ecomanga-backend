import { Embedded, Entity, OneToOne } from '@mikro-orm/core';
import { Base } from './base.entity';
import { Address, User } from '.';

@Entity()
export class BillingAddress extends Base {
  @Embedded()
  address!: Address;

  @OneToOne()
  user!: User;

  constructor(address: Address) {
    super();
    this.address = address;
  }
}
