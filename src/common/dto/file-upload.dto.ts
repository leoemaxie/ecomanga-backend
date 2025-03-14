import { ApiProperty } from '@nestjs/swagger';

export class FileUploadDto {
  @ApiProperty({
    type: 'string',
    format: 'binary',
    description: 'The file to upload',
  })
  file: any;
}

export class FileUploadResponseDto {
  /**
   * The URL of the uploaded file
   */
  url: string;
}
