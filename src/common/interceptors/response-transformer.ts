import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class ResponseTransformer implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const { limit, page } = request.query;
    request.query.limit = limit || 100;

    return next.handle().pipe(
      map((data) => {
        const response = { data: data.itmes, pagination: {} };

        if (data._total) {
          response.pagination = this.computePagination(
            data._total,
            limit,
            page,
            request.url,
          );
          return response;
        }

        return { data };
      }),
    );
  }

  computePagination(total: number, limit: number, page: number, url: string) {
    const totalPages = Math.ceil(total / limit);
    const currentPage = page > totalPages ? totalPages : page;
    const links = {
      self: `${url}?page=${currentPage}&limit=${limit}`,
      first: `${url}?page=1&limit=${limit}`,
      last: `${url}?page=${totalPages}&limit=${limit}`,
      prev:
        currentPage > 1
          ? `${url}?page=${currentPage - 1}&limit=${limit}`
          : null,
      next:
        currentPage < totalPages
          ? `${url}?page=${currentPage + 1}&limit=${limit}`
          : null,
    };

    return {
      totalItems: total,
      totalPages,
      currentPage,
      perPage: limit,
      links,
    };
  }
}
