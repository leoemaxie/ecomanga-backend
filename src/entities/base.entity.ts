import { BaseEntity, Property } from '@mikro-orm/core';

export abstract class Base extends BaseEntity {
  @Property({ primary: true, autoincrement: true })
  id?: number | bigint;

  @Property()
  createdAt?: Date = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt?: Date = new Date();
}
