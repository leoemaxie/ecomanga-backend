import { applyDecorators, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiOperation, ApiBody, ApiConsumes } from '@nestjs/swagger';
import { FileUploadDto } from '../dto';

export function FileUpload(options?: {
  fieldName?: string;
  summary?: string;
  description?: string;
}) {
  return applyDecorators(
    UseInterceptors(FileInterceptor(options?.fieldName ?? 'file')),
    ApiOperation({ summary: options?.summary ?? 'Upload a file' }),
    ApiConsumes('multipart/form-data'),
    ApiBody({
      description: options?.description,
      type: FileUploadDto,
    }),
  );
}
