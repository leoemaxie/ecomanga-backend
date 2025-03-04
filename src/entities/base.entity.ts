import { BaseEntity, Filter, Property } from '@mikro-orm/core';
import { timePeriodFilters } from 'src/common/constants';

timePeriodFilters.forEach((filter) => Filter(filter));
@Filter({ name: 'soft-delete', cond: { deletedAt: null } })
export abstract class Base extends BaseEntity {
  @Property({ primary: true, autoincrement: true })
  id?: number | bigint;

  @Property()
  createdAt?: Date = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt?: Date = new Date();
}
