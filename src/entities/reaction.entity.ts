import { Entity, Property } from '@mikro-orm/core';
import { Base } from './base.entity';

@Entity()
export class Reaction extends Base {
  @Property()
  userId!: string;

  @Property()
  postId!: number;

  @Property()
  type!: string;
}
