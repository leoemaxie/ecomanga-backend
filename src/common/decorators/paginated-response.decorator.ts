import { applyDecorators, Type } from '@nestjs/common';
import {
  ApiExtraModels,
  ApiResponse,
  getSchemaPath,
} from '@nestjs/swagger';
import { PaginatedResponseDto } from '../dto';
import { ResponseHeaders } from './data-response.decorator';

export function ApiPaginatedResponse<TModel extends Type<any>>(
  model: TModel,
  options?: { status?: number },
) {
  return applyDecorators(
    ApiExtraModels(PaginatedResponseDto, model),
    ResponseHeaders(),
    ApiResponse({
      headers: {
        'X-Total-Count': {
          description: 'Total number of items',
          schema: {
            type: 'integer',
            format: 'int32',
          },
        },
        'X-Total-Pages': {
          description: 'Total number of pages',
          schema: {
            type: 'integer',
            format: 'int32',
          },
        },
        'X-Current-Page': {
          description: 'Current page number',
          schema: {
            type: 'integer',
            format: 'int32',
          },
        },
        'X-Per-Page': {
          description: 'Number of items per page',
          schema: {
            type: 'integer',
            format: 'int32',
          },
        },
        'X-Has-Next': {
          description: 'Indicates if there is a next page',
          schema: {
            type: 'boolean',
          },
        },
        'X-Has-Previous': {
          description: 'Indicates if there is a previous page',
          schema: {
            type: 'boolean',
          },
        },
        'Link': {
          description: 'Pagination links',
          schema: {
            type: 'string',
            example:
              '<https://api.example.com/v1/resource?page=1&limit=10>; rel="first", <https://api.example.com/v1/resource?page=2&limit=10>; rel="next", <https://api.example.com/v1/resource?page=5&limit=10>; rel="last"',
          },
        },
      },
    }),
    ApiResponse({
      status: options?.status ?? 200,
      description: 'Successful response',
      schema: {
        allOf: [
          { $ref: getSchemaPath(PaginatedResponseDto) },
          {
            properties: {
              data: {
                type: 'array',
                items: { $ref: getSchemaPath(model) },
              },
            },
          },
        ],
      },
    }),
  );
}
