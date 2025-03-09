import {
  Collection,
  Enum,
  Entity,
  ManyToOne,
  OneToMany,
  Property,
} from '@mikro-orm/core';
import { Base } from './base.entity';
import { OrderItem, PaymentMethod, ShippingAddress, User } from '.';
import { OrderStatus } from '../common/constants';

@Entity()
export class Order extends Base {
  @ManyToOne()
  user!: User;

  @Property()
  totalPrice!: number;

  @Enum(() => OrderStatus)
  status?: OrderStatus = OrderStatus.PENDING;

  @ManyToOne()
  paymentMethod!: PaymentMethod;

  @OneToMany(() => OrderItem, (orderItem) => orderItem.order)
  items = new Collection<OrderItem>(this);

  @ManyToOne(() => ShippingAddress)
  shippingAddress!: ShippingAddress;

  constructor(partial: Partial<Order>) {
    super();
    Object.assign(this, partial);
  }
}
