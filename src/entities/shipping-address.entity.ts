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

  @ManyToOne({ hidden: true, deleteRule: 'set null' })
  user!: User;

  @OneToMany(() => Order, (order) => order.shippingAddress)
  orders = new Collection<Order>(this);

  constructor(address: Address, user: User) {
    super();
    this.address = address;
    this.user = user;
  }
}
