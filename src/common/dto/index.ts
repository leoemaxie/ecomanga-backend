import {
  BadRequest,
  Conflict,
  Forbidden,
  InternalServerError,
  Unauthorized,
} from './error.dto.ts';
import {
  PaginationQuery,
  Pagination,
  PaginatedResponse,
} from './pagination.dto';
import { MappedData } from './success-response.dto';
import { FileUploadDto, FileUploadResponseDto } from './file-upload.dto';
import { BaseQuery } from './base-query.dto..js';

export {
  BadRequest,
  BaseQuery,
  Conflict,
  FileUploadDto,
  FileUploadResponseDto,
  Forbidden,
  InternalServerError,
  MappedData,
  PaginationQuery,
  PaginatedResponse,
  Pagination,
  Unauthorized,
};
