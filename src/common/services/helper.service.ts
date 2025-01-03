import { Injectable } from '@nestjs/common';
import { Request } from 'express';
import {
  MappedData,
  PaginatedResponse,
  Pagination,
  PaginationQuery,
} from '../dto';

/**
 * Helper service to return success messages and paginate data
 */
@Injectable()
export class HelperService {
  success<T>(message: T) {
    return { message };
  }

  paginate<T>(items: T[], pagination: Pagination): PaginatedResponse<T> {
    return { data: items, pagination };
  }

  mapData<T>(data: T): MappedData<T> {
    return { data };
  }

  computePagination(
    req: Request,
    query: PaginationQuery,
    total: number,
  ): Pagination {
    const { page = 1, limit = 100 } = query;
    const url = `${req.protocol}://${req.get('host')}${req.path}`;
    const totalPages = Math.ceil(total / limit);
    const hasNextPage = page < totalPages;
    const hasPrevPage = page > 1;
    const links = {
      self: `${url}?page=${page}&limit=${limit}`,
      first: `${url}?page=1&limit=${limit}`,
      last: `${url}?page=${totalPages}&limit=${limit}`,
      prev: `${url}?page=${page - 1}&limit=${limit}`,
      next: `${url}?page=${page + 1}&limit=${limit}`,
    };

    return {
      page,
      limit,
      total,
      totalPages,
      hasNextPage,
      hasPrevPage,
      links,
    };
  }
}
