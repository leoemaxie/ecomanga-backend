"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.timePeriodFilters = exports.TimePeriod = void 0;
var TimePeriod;
(function (TimePeriod) {
    TimePeriod["TODAY"] = "1d";
    TimePeriod["LAST_30_DAYS"] = "30d";
    TimePeriod["LAST_90_DAYS"] = "90d";
    TimePeriod["LAST_180_DAYS"] = "180d";
    TimePeriod["THIS_MONTH"] = "1m";
    TimePeriod["THIS_WEEK"] = "1w";
    TimePeriod["THIS_YEAR"] = "1y";
})(TimePeriod || (exports.TimePeriod = TimePeriod = {}));
exports.timePeriodFilters = [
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
//# sourceMappingURL=filter.js.map