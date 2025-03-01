import { Collection, Entity, ManyToMany, Property } from '@mikro-orm/core';
import { Base } from './base.entity';
import { Cart } from './cart.entity';

@Entity()
export class Product extends Base {
  @Property()
  name!: string;

  @Property()
  description!: string;

  @Property()
  price!: number;

  @Property()
  image!: string;

  @Property()
  category!: string;

  @Property()
  stock!: number;

  @Property()
  rating?: number;

  @ManyToMany(() => Cart, (cart) => cart.products)
  carts = new Collection<Cart>(this);

  constructor(partial: Partial<Product>) {
    super();
    Object.assign(this, partial);
  }
}
