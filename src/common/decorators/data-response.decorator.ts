import { applyDecorators, Type } from '@nestjs/common';
import { ApiExtraModels, ApiResponse, getSchemaPath } from '@nestjs/swagger';
import { MappedData } from '../dto';

export function ApiDataResponse<TModel extends Type<any>>(
  model: TModel,
  options?: { status?: number },
) {
  return applyDecorators(
    ApiExtraModels(MappedData, model),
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
