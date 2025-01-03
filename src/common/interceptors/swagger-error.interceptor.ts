import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Reflector } from '@nestjs/core';
import { ApiProperty, ApiResponse, ApiResponseOptions } from '@nestjs/swagger';

@Injectable()
export class SwaggerErrorsInterceptor implements NestInterceptor {
  constructor(private reflector: Reflector) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const target = context.getHandler();
    const responses =
      this.reflector.get<ApiResponseOptions[]>('swagger/apiResponse', target) ||
      [];

    if (!responses.some((response) => response.status === 400)) {
      ApiResponse({
        status: 400,
        description: 'Bad Request',
        type: ErrorResponseDto,
      });
    }
    if (!responses.some((response) => response.status === 401)) {
      ApiResponse({
        status: 401,
        description: 'Unauthorized',
        type: ErrorResponseDto,
      });
    }
    if (!responses.some((response) => response.status === 500)) {
      ApiResponse({
        status: 500,
        description: 'Internal Server Error',
        type: ErrorResponseDto,
      });
    }

    return next.handle().pipe(tap(() => {}));
  }
}

class ErrorResponseDto {
  @ApiProperty({ example: 400 })
  statusCode: number;

  @ApiProperty({ example: 'Bad Request' })
  message: string;

  @ApiProperty({ example: 'Validation failed' })
  error: string;
}
