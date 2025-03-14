import { IsOptional, Max, IsPositive, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class PaginationQueryDto {
  @IsOptional()
  @IsPositive()
  @Type(() => Number)
  page?: number;

  @IsOptional()
  @IsPositive()
  @Type(() => Number)
  offset?: number;

  @IsOptional()
  @Min(10)
  @Max(100)
  @Type(() => Number)
  limit?: number = 50;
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
