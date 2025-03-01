import { Entity, Property, ManyToOne } from '@mikro-orm/core';
import { Base } from './base.entity';
import { Order, Product } from '.';

@Entity()
export class OrderItem extends Base {
  @ManyToOne()
  order!: Order;

  @ManyToOne()
  product!: Product;

  @Property()
  quantity!: number;

  @Property()
  price!: number;

  constructor(partial: Partial<OrderItem>) {
    super();
    Object.assign(this, partial);
  }
}
