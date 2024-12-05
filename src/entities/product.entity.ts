import { Entity, Property } from '@mikro-orm/core';
import { Base } from './base.entity';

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
}