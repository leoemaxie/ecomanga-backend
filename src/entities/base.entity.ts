import { BaseEntity, Filter, Property } from '@mikro-orm/core';
import { timePeriodFilters, TimePeriod } from '../common/constants';

function ToDate(timePeriod: TimePeriod): { start: Date; end: Date } {
  const date = new Date();
  let start: Date, end: Date;
  switch (timePeriod) {
    case TimePeriod.TODAY:
      start = new Date(date.setHours(0, 0, 0, 0));
      end = new Date(date.setHours(23, 59, 59, 999));
      break;
    case TimePeriod.THIS_WEEK:
      start = new Date(date.setDate(date.getDate() - date.getDay()));
      start.setHours(0, 0, 0, 0);
      end = new Date(start);
      end.setDate(end.getDate() + 6);
      end.setHours(23, 59, 59, 999);
      break;
    case TimePeriod.THIS_MONTH:
      start = new Date(date.getFullYear(), date.getMonth(), 1);
      end = new Date(date.getFullYear(), date.getMonth() + 1, 0);
      end.setHours(23, 59, 59, 999);
      break;
    case TimePeriod.THIS_YEAR:
      start = new Date(date.getFullYear(), 0, 1);
      end = new Date(date.getFullYear(), 11, 31);
      end.setHours(23, 59, 59, 999);
      break;
    case TimePeriod.LAST_30_DAYS:
      start = new Date(date.setDate(date.getDate() - 30));
      start = new Date(date.setDate(date.getDate() - 90));
      start.setHours(0, 0, 0, 0);
      end = new Date();
      break;
    case TimePeriod.LAST_180_DAYS:
      start = new Date(date.setDate(date.getDate() - 180));
      start.setHours(0, 0, 0, 0);
      end = new Date();
      break;
    default:
      start = new Date(0);
      end = new Date();
  }
  return { start, end };
}

@Filter({ name: 'soft-delete', cond: { deletedAt: null } })
@Filter({
  name: TimePeriod.TODAY,
  cond: { createdAt: { $eq: ToDate(TimePeriod.TODAY).start } },
})
@Filter({
  name: TimePeriod.THIS_WEEK,
  cond: {
    createdAt: {
      $gte: ToDate(TimePeriod.THIS_WEEK).start,
      $lte: ToDate(TimePeriod.THIS_WEEK).end,
    },
  },
})
export abstract class Base extends BaseEntity {
  @Property({ primary: true, autoincrement: true })
  id?: number | bigint;

  @Property()
  createdAt?: Date = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt?: Date = new Date();
}
