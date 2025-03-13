import { PaginationQueryDto } from './pagination.dto';
export declare class BaseQueryDto extends PaginationQueryDto {
    sort?: string;
    group?: string;
}
