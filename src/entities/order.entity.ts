import { Entity, OneToOne, OneToMany, Property } from '@mikro-orm/core';
import { Base } from './base.entity';
import { User } from './user.entity';
import { Product } from './product.entity';

@Entity()
export class Order extends Base {
  @Property()
  userId!: string;

  @Property()
  productId!: string;

  @Property()
  quantity!: number;

  @OneToOne({ entity: () => User, mapToPk: true, fieldName: 'userId' })
  user!: User;

  // @OneToMany({
  //   entity: () => Product,
  //   fieldName: 'productId',
  //   mappedBy: 'id',
  // })
  // product!: Product;
}
