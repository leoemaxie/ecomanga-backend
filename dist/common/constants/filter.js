"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    TimePeriod: function() {
        return TimePeriod;
    },
    timePeriodFilters: function() {
        return timePeriodFilters;
    }
});
var TimePeriod = /*#__PURE__*/ function(TimePeriod) {
    TimePeriod["TODAY"] = "1d";
    TimePeriod["LAST_30_DAYS"] = "30d";
    TimePeriod["LAST_90_DAYS"] = "90d";
    TimePeriod["LAST_180_DAYS"] = "180d";
    TimePeriod["THIS_MONTH"] = "1M";
    TimePeriod["THIS_WEEK"] = "1w";
    TimePeriod["THIS_YEAR"] = "1y";
    return TimePeriod;
}({});
const timePeriodFilters = [
    {
        name: 'soft-delete',
        cond: {
            deletedAt: null
        }
    },
    {
        name: "1d",
        cond: {
            createdAt: {
                $eq: "1d"
            }
        }
    },
    {
        name: "1w",
        cond: {
            createdAt: {
                $gte: "1w"
            }
        }
    },
    {
        name: "1M",
        cond: {
            createdAt: {
                $gte: "1M"
            }
        }
    },
    {
        name: "1y",
        cond: {
            createdAt: {
                $gte: "1y"
            }
        }
    },
    {
        name: "30d",
        cond: {
            createdAt: {
                $gte: "30d"
            }
        }
    },
    {
        name: "90d",
        cond: {
            createdAt: {
                $gte: "90d"
            }
        }
    },
    {
        name: "180d",
        cond: {
            createdAt: {
                $gte: "180d"
            }
        }
    }
];

//# sourceMappingURL=filter.js.map