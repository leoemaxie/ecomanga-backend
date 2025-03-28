import { applyDecorators, Type } from '@nestjs/common';
import { ApiExtraModels, ApiResponse, getSchemaPath } from '@nestjs/swagger';
import { MappedData } from '../dto';

export function ApiDataResponse<TModel extends Type<any>>(
  model: TModel,
  options?: { status?: number },
) {
  return applyDecorators(
    ApiExtraModels(MappedData, model),
    ResponseHeaders(),
    ApiResponse({
      status: options?.status ?? 200,
      description: 'Successful response',
      schema: {
        allOf: [
          { $ref: getSchemaPath(MappedData) },
          {
            properties: {
              data: { $ref: getSchemaPath(model) },
            },
          },
        ],
      },
    }),
  );
}

export function ResponseHeaders() {
  return ApiResponse({
    headers: {
      'x-rate-limit-limit': {
        required: true,
        description:
          'The number of requests allowed in the current time window.',
        schema: {
          type: 'integer',
          format: 'int32',
          default: 1500,
        },
      },
      'x-rate-limit-remaining': {
        required: true,
        description:
          'The number of requests remaining in the current time window.',
        schema: {
          type: 'integer',
          format: 'int32',
          default: 1499,
        },
      },
      'x-rate-limit-reset': {
        required: true,
        description: 'The time at which the current rate limit window resets.',
        schema: {
          type: 'integer',
          format: 'int32',
          default: Math.floor(Date.now() / 1000) + 3600,
        },
      },
    },
  });
}
