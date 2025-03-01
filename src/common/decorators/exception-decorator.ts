import { applyDecorators, SetMetadata } from '@nestjs/common';
import { ApiResponse } from '@nestjs/swagger';
import { BadRequest, InternalServerError, Unauthorized } from '../dto';

export function ApiException(isPublic: boolean = false) {
  return applyDecorators(
    SetMetadata('swagger/apiResponse', true),
    ...(isPublic
      ? []
      : [
          ApiResponse({
            status: 401,
            description:
              'Unauthorized. User is not authorized to access this resource',
            type: Unauthorized,
          }),
        ]),
    ApiResponse({
      status: 400,
      description:
        'BadRequest. The request could not be completed. This could be due to malformed query, validation error or incorrect / missing request fields',
      type: BadRequest,
    }),
    ApiResponse({
      status: 500,
      description:
        'Internal Server Error. An unexpected error occurred on the server',
      type: InternalServerError,
    }),
  );
}
