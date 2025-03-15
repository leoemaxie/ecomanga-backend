export enum TimePeriod {
  TODAY = '1d',
  LAST_30_DAYS = '30d',
  LAST_90_DAYS = '90d',
  LAST_180_DAYS = '180d',
  THIS_MONTH = '1m',
  THIS_WEEK = '1w',
  THIS_YEAR = '1y',
}

export const timePeriodFilters = [
  { name: 'soft-delete', cond: { deletedAt: null } },
  { name: TimePeriod.TODAY, cond: { createdAt: { $eq: TimePeriod.TODAY } } },
  {
    name: TimePeriod.THIS_WEEK,
    cond: { createdAt: { $gte: TimePeriod.THIS_WEEK } },
  },
  {
    name: TimePeriod.THIS_MONTH,
    cond: { createdAt: { $gte: TimePeriod.THIS_MONTH } },
  },
  {
    name: TimePeriod.THIS_YEAR,
    cond: { createdAt: { $gte: TimePeriod.THIS_YEAR } },
  },
  {
    name: TimePeriod.LAST_30_DAYS,
    cond: { createdAt: { $gte: TimePeriod.LAST_30_DAYS } },
  },
  {
    name: TimePeriod.LAST_90_DAYS,
    cond: { createdAt: { $gte: TimePeriod.LAST_90_DAYS } },
  },
  {
    name: TimePeriod.LAST_180_DAYS,
    cond: { createdAt: { $gte: TimePeriod.LAST_180_DAYS } },
  },
];
