import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { EntityManager, FilterQuery } from '@mikro-orm/postgresql';
import { EntityName } from '@mikro-orm/nestjs';
import { Request } from 'express';
import {
  MappedData,
  PaginatedResponse,
  Pagination,
  PaginationQuery,
} from '../dto';
import { BaseQuery } from '../dto';

@Injectable()
export class HelperService {
  success<T>(message: T) {
    return { message };
  }

  paginate<T>(items: T[], pagination: Pagination | {}): PaginatedResponse<T> {
    return { data: items, pagination };
  }

  mapData<T>(data: T): MappedData<T> {
    return { data };
  }

  computePagination(
    req: Request,
    query: PaginationQuery,
    total: number,
  ): Pagination | {} {
    if (total === 0) return {};

    const { page = 1, limit = 100 } = query;
    const url = `${req.protocol}://${req.get('host')}${req.path}`;
    const totalPages = Math.ceil(total / limit);
    const hasNextPage = page < totalPages;
    const hasPrevPage = page > 1;
    const links = {
      self: `${url}?page=${page}&limit=${limit}`,
      first: `${url}?page=1&limit=${limit}`,
      last: `${url}?page=${totalPages}&limit=${limit}`,
      ...(hasPrevPage && { prev: `${url}?page=${page - 1}&limit=${limit}` }),
      ...(hasNextPage && { next: `${url}?page=${page + 1}&limit=${limit}` }),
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

  buildSearchQuery<T>(query: BaseQuery, fields: (keyof T)[]): any {
    const search = query.search?.trim();
    if (!search) return {};

    return {
      $or: fields.map((field) => ({
        [field]: { $ilike: `%${search}%` },
      })),
    };
  }

  buildSortQuery<T>(query: BaseQuery, fields: (keyof T)[]): any {
    const sort = query.sort?.trim();
    if (!sort) return {};

    const [field, order] = sort.split(':');
    if (!fields.includes(field as keyof T)) return {};

    return {
      [field]: order === 'desc' ? 'DESC' : 'ASC',
    };
  }

  buildFilterQuery<T>(query: any, fields: (keyof T)[]): any {
    return fields.reduce((acc, field) => {
      if (query[field]) {
        return {
          ...acc,
          [field]: query[field],
        };
      }

      return acc;
    }, {});
  }

  buildGroupQuery<T>(query: BaseQuery, fields: (keyof T)[]): any {
    const group = query.group?.trim();
    if (!group) return {};
    if (!fields.includes(group as keyof T)) return {};

    return {
      [group]: { $group: group as keyof T },
    };
  }

  buildQuery<T>(query: BaseQuery, fields: (keyof T)[]): any {
    return {
      ...this.buildSearchQuery(query, fields),
      ...this.buildSortQuery(query, fields),
      ...this.buildGroupQuery(query, fields),
    };
  }

  async verifyOwnership<T extends object>(
    em: EntityManager,
    entityClass: EntityName<T>,
    id: number | string,
    userId: string,
    ownershipCheck: (entity: T, userId: string) => boolean,
  ): Promise<T> {
    const entity = await em.findOne<T>(entityClass, { id } as FilterQuery<T>);

    if (!entity) {
      throw new NotFoundException(`${entityClass} not found`);
    }
    if (!ownershipCheck(entity, userId)) {
      throw new ForbiddenException(
        `User ${userId} does not have permission on ${entityClass} with ID ${id}`,
      );
    }
    return entity;
  }
}
