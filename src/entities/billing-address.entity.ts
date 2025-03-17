import { Embedded, Entity, EntityDTO, OneToOne } from '@mikro-orm/core';
import { Base } from './base.entity';
import { Address, User } from '.';

@Entity()
export class BillingAddress extends Base {
  @Embedded()
  address!: Address;

  @OneToOne({ hidden: true })
  user!: User;

  constructor(address: Address, user: User) {
    super();
    this.address = address;
  }
}
