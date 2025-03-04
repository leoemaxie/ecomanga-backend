import { IsOptional, Max, IsPositive } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class PaginationQueryDto {
  @IsOptional()
  @IsPositive()
  page?: number;

  @IsOptional()
  @IsPositive()
  offset?: number;

  @IsOptional()
  @IsPositive()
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

export class PaginatedResponseDto<T> {
  @ApiProperty({
    description: 'The Data to be returned',
  })
  data: T[];

  @ApiProperty({
    description: 'The Pagination information',
    type: Pagination,
  })
  pagination: Pagination;
}
