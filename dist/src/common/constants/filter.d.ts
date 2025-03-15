export declare enum TimePeriod {
    TODAY = "1d",
    LAST_30_DAYS = "30d",
    LAST_90_DAYS = "90d",
    LAST_180_DAYS = "180d",
    THIS_MONTH = "1m",
    THIS_WEEK = "1w",
    THIS_YEAR = "1y"
}
export declare const timePeriodFilters: ({
    name: string;
    cond: {
        deletedAt: any;
        createdAt?: undefined;
    };
} | {
    name: TimePeriod;
    cond: {
        createdAt: {
            $eq: TimePeriod;
            $gte?: undefined;
        };
        deletedAt?: undefined;
    };
} | {
    name: TimePeriod;
    cond: {
        createdAt: {
            $gte: TimePeriod;
            $eq?: undefined;
        };
        deletedAt?: undefined;
    };
})[];
