import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Request, Response } from 'express';
import { Pagination, PaginationQueryDto } from '../dto';

@Injectable()
export class ResponseTransformer implements NestInterceptor {
  constructor(private readonly reflector: Reflector) {}
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const isPublic = this.reflector.getAllAndOverride<boolean>('isPublic', [
      context.getHandler(),
      context.getClass(),
    ]);
    const request = context.switchToHttp().getRequest<Request>();
    const response = context.switchToHttp().getResponse<Response>();
    const query = request.query as PaginationQueryDto;

    if (isPublic) return next.handle();
    return next.handle().pipe(
      map((res) => {
        if (Array.isArray(res)) {
          const total = res.length;
          if (total < 1) return { data: res };
          const pagination = this.computePagination(request, query, total);
          this.generatePaginationHeaders(response, pagination);
          return { data: res, pagination };
        }
        return { data: res };
      }),
    );
  }

  private generatePaginationHeaders(res: Response, pagination: Pagination) {
    for (const [key, value] of Object.entries(pagination)) {
      if (key === 'links') continue;
      const hyphenatedKey = key
        .replace(/([a-z])([A-Z])/g, '$1-$2')
        .replace(/_/g, '-')
        .toLowerCase()
        .split('-')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join('-');
      res.setHeader(`X-${hyphenatedKey}`, value);
    }
    for (const [key, value] of Object.entries(pagination.links)) {
      res.setHeader(`Link`, `<${value}>; rel="${key}"`);
    }
  }

  private buildQueryString(query: Record<string, any>): string {
    const { page, limit, offset, ...rest } = query;
    const queryString = Object.entries(rest)
      .map(([key, value]) => `${key}=${value}`)
      .join('&');
    return queryString ? `${queryString}&` : '';
  }

  private computePagination(
    req: Request,
    query: PaginationQueryDto,
    total: number,
  ): Pagination {
    const { page = 1, limit = 50 } = query;
    const url = `${req.protocol}://${req.get('host')}${req.path}`;
    const totalPages = Math.ceil(total / limit);
    const hasNextPage = page < totalPages;
    const hasPrevPage = page > 1;
    const queryString = this.buildQueryString(query);
    const links = {
      self: `${url}?${queryString}page=${page}&limit=${limit}`,
      first: `${url}?${queryString}page=1&limit=${limit}`,
      last: `${url}?${queryString}page=${totalPages}&limit=${limit}`,
      ...(hasPrevPage && {
        prev: `${url}?${queryString}page=${page - 1}&limit=${limit}`,
      }),
      ...(hasNextPage && {
        next: `${url}?${queryString}page=${page + 1}&limit=${limit}`,
      }),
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
