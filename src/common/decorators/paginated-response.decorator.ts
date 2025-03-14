import { applyDecorators, Type } from '@nestjs/common';
import {
  ApiExtraModels,
  ApiHeaders,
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
    ApiHeaders([
      {
        name: 'X-Total-Count',
        required: true,
        schema: {
          type: 'integer',
          format: 'int32',
        },
      },
      {
        name: 'X-Total-Pages',
        required: true,
        schema: {
          type: 'integer',
          format: 'int32',
        },
      },
      {
        name: 'X-Current-Page',
        required: true,
        schema: {
          type: 'integer',
          format: 'int32',
        },
      },
      {
        name: 'X-Per-Page',
        required: true,
        schema: {
          type: 'integer',
          format: 'int32',
        },
      },
      {
        name: 'X-Has-Next',
        required: true,
        schema: {
          type: 'boolean',
        },
      },
      {
        name: 'X-Has-Previous',
        required: true,
        schema: {
          type: 'boolean',
        },
      },
      {
        name: 'Link',
        required: true,
        schema: {
          type: 'string',
          example:
            '<https://api.example.com/v1/resource?page=1&limit=10>; rel="first", <https://api.example.com/v1/resource?page=2&limit=10>; rel="next", <https://api.example.com/v1/resource?page=5&limit=10>; rel="last"',
        },
      },
    ]),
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
