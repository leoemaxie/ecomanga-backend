import { ParseFilePipeBuilder, HttpStatus } from '@nestjs/common';

export function FileValidator(fileType?: RegExp | string, maxSize?: number) {
  return new ParseFilePipeBuilder()
    .addFileTypeValidator({
      fileType: fileType ?? /\.(jpe?g|png|gif|pdf|mp4)$/i,
    })
    .addMaxSizeValidator({
      maxSize: maxSize ?? 2 * 1024 * 1024,
    })
    .build({
      errorHttpStatusCode: HttpStatus.BAD_REQUEST,
    });
}
