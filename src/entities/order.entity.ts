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
  @ManyToOne({ serializer: (e: User) => e.userId })
  user!: User;

  @Property()
  totalPrice!: number;

  @Enum(() => OrderStatus)
  status?: OrderStatus = OrderStatus.PENDING;

  @ManyToOne({ serializer: (e: PaymentMethod) => e.serializedCardNumber })
  paymentMethod!: PaymentMethod;

  @OneToMany(() => OrderItem, (orderItem) => orderItem.order)
  items = new Collection<OrderItem>(this);

  @ManyToOne({ serializer: (e: ShippingAddress) => e.address })
  shippingAddress!: ShippingAddress;

  constructor(partial: Partial<Order>) {
    super();
    Object.assign(this, partial);
  }
}
