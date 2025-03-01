import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiOperation, ApiNoContentResponse } from '@nestjs/swagger';

/**
 * Decorator for setting the response status to 204 No Content in both the HTTP
 * response and Swagger documentation.
 */
export function NoContent(options?: {
  summary?: string;
  description?: string;
}) {
  return applyDecorators(
    HttpCode(HttpStatus.NO_CONTENT),
    ApiOperation({ summary: options?.summary ?? 'No Content' }),
    ApiNoContentResponse({
      description: options?.description ?? 'Successful Response',
    }),
  );
}
