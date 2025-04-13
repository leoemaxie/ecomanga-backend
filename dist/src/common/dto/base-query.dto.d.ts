import { PaginationQueryDto } from './pagination.dto';
export declare class BaseQueryDto extends PaginationQueryDto {
    sort?: string;
    from?: string;
    to?: string;
    lastDays?: number;
    fromTime?: string;
    toTime?: string;
    dateField?: string;
    group?: string;
}
