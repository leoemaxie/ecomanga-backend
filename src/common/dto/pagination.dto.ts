import { ApiProperty, ApiQuery } from '@nestjs/swagger';
import { IsInt, IsOptional, Min, Max } from 'class-validator';

// @ApiQuery({
//   name: 'page',
//   required: false,
//   type: Number,
//   description:
//     'Page number. Minimum value is 1. Specifying a page  without a limit defaults to 100. It is recommended to use the links in the pagination object for navigation.',
// })
// @ApiQuery({
//   name: 'offset',
//   required: false,
//   type: Number,
//   description: 'Offset value. Maximum allowed is 1000. Minimum value is 1.',
// })
// @ApiQuery({
//   name: 'limit',
//   required: false,
//   type: Number,
//   description: 'Limit value. Maximum allowed is 100. Minimum value is 1.',
// })
export class PaginationQuery {
  @IsOptional()
  @IsInt()
  @Min(1)
  page?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(1000)
  offset?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number;
}

export class Pagination {
  /**
   * The current page number
   */
  page: number;

  /**
   * Number of items per page
   */
  limit: number;

  /**
   * Total number of items
   */
  total: number;

  /**
   * Total number of pages
   */
  totalPages: number;

  /**
   * True if there is a previous page
   */
  hasPrevPage: boolean;

  /**
   * True if there is a next page
   */
  hasNextPage: boolean;

  /**
   * Links to navigate to the first, last, previous and next pages
   */
  links: {
    self: string;
    first: string;
    prev: string;
    next: string;
    last: string;
  };
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: Pagination;
}
