import { applyDecorators, Type } from '@nestjs/common';
import {
  ApiExtraModels,
  ApiResponse,
  getSchemaPath,
} from '@nestjs/swagger';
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
        schema: {
          type: 'integer',
          format: 'int32',
        },
      },
      'x-rate-limit-remaining': {
        required: true,
        schema: {
          type: 'integer',
          format: 'int32',
        },
      },
      'x-rate-limit-reset': {
        required: true,
        schema: {
          type: 'integer',
          format: 'int32',
        },
      },
    },
  });
}
