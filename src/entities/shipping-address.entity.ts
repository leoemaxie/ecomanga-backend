import {
  Collection,
  Embedded,
  Entity,
  ManyToOne,
  OneToMany,
} from '@mikro-orm/core';
import { Base } from './base.entity';
import { Address, Order, User } from '.';

@Entity()
export class ShippingAddress extends Base {
  @Embedded()
  address!: Address;

  @ManyToOne()
  user!: User;

  @OneToMany(() => Order, (order) => order.shippingAddress)
  orders = new Collection<Order>(this);

  constructor(address: Address) {
    super();
    this.address = address;
  }
}
