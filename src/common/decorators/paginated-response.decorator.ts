import { applyDecorators, Type } from '@nestjs/common';
import { ApiExtraModels, ApiResponse, getSchemaPath } from '@nestjs/swagger';
import { PaginatedResponse } from '../dto';

export function ApiPaginatedResponse<TModel extends Type<any>>(
  model: TModel,
  options?: { status?: number },
) {
  return applyDecorators(
    ApiExtraModels(PaginatedResponse, model),
    ApiResponse({
      status: options?.status ?? 200,
      description: 'Successful response',
      schema: {
        allOf: [
          { $ref: getSchemaPath(PaginatedResponse) },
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
