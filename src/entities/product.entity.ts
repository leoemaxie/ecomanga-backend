import {
  Collection,
  Entity,
  ManyToMany,
  ManyToOne,
  Property,
} from '@mikro-orm/core';
import { Base } from './base.entity';
import { Cart } from './cart.entity';
import { User } from './user.entity';

@Entity()
export class Product extends Base {
  @Property()
  name: string;

  @Property()
  description: string;

  @Property()
  price: number;

  @Property()
  image?: string;

  @Property()
  category: string;

  @Property()
  stock: number;

  @Property()
  rating?: number;

  @ManyToOne({ serializer: (value) => value.userId })
  seller: User;

  @ManyToMany(() => Cart, (cart) => cart.products, { hidden: true })
  carts = new Collection<Cart>(this);

  constructor(partial: Partial<Product>) {
    super();
    Object.assign(this, partial);
  }
}
