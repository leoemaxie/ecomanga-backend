import {
  Entity,
  OneToOne,
  Property,
  ManyToMany,
  Collection,
  Enum,
} from '@mikro-orm/core';
import { Base } from './base.entity';
import { User } from './user.entity';
import { Product } from './product.entity';
import { CartStatus } from '../common/constants';

@Entity()
export class Cart extends Base {
  @Property()
  quantity!: number;

  @Property()
  totalPrice?: number;

  @Enum()
  status!: CartStatus;

  @OneToOne()
  user!: User;

  @ManyToMany(() => Product, (product) => product.carts, { owner: true })
  products = new Collection<Product>(this);

  total(): number {
    return this.products.getItems().reduce((acc, product) => {
      return acc + product.price;
    }, 0);
  }

  constructor(partial: Partial<Cart>) {
    super();
    this.totalPrice = this.total();
    Object.assign(this, partial);
  }
}
