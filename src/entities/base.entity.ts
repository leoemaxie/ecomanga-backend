import { BaseEntity, Filter, Property } from '@mikro-orm/core';

@Filter({ name: 'soft-delete', cond: { deletedAt: null } })
@Filter({
  name: 'date',
  cond: (args) => ({ createdAt: { $gte: args.date } }),
})
export abstract class Base extends BaseEntity {
  @Property({ primary: true, autoincrement: true })
  id?: number | bigint;

  @Property()
  createdAt?: Date = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt?: Date = new Date();
}
