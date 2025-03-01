import { IsOptional, IsInt, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class PaginationQuery {
  @IsOptional()
  @IsInt()
  @Min(1)
  @Type(() => Number)
  page?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Type(() => Number)
  offset?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(100)
  @Type(() => Number)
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

export class PaginatedResponse<T> {
  @ApiProperty({
    description: 'The Data to be returned',
  })
  data: T[];
  pagination: Pagination | {};
}
