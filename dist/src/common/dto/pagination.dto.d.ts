export declare class PaginationQueryDto {
    page?: number;
    offset?: number;
    limit?: number;
}
export declare class Pagination {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasPrevPage: boolean;
    hasNextPage: boolean;
    links: {
        self: string;
        first: string;
        prev: string;
        next: string;
        last: string;
    };
}
export declare class PaginatedResponseDto<T> {
    data: T[];
    pagination: Pagination;
}
