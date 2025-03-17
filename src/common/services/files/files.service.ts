import { Injectable } from '@nestjs/common';
import { FileUploadResponseDto } from 'src/common/dto';
import { EntityClass } from '@mikro-orm/core';
import { v2 as cloudinary, TransformationOptions } from 'cloudinary';
import { ConfigService } from '@nestjs/config';
import { EntityManager } from '@mikro-orm/postgresql';

@Injectable()
export class FileService {
  constructor(
    private readonly configService: ConfigService,
    private readonly em: EntityManager,
  ) {
    cloudinary.config({
      cloud_name: this.configService.get('CLOUDINARY_CLOUD_NAME'),
      api_key: this.configService.get('CLOUDINARY_API_KEY'),
      api_secret: this.configService.get('CLOUDINARY_API_SECRET'),
    });
  }

  async upload<T>(
    entity: EntityClass<T>,
    id: string | number,
    field: keyof T,
    file: Express.Multer.File,
    transformation?: TransformationOptions,
  ): Promise<FileUploadResponseDto> {
    const result = await new Promise<{ secure_url: string }>(
      (resolve, reject) => {
        cloudinary.uploader
          .upload_stream(
            {
              folder: entity.name.toLowerCase(),
              public_id: `${id}-${String(field)}`,
              resource_type: 'auto',
              overwrite: true,
              transformation: transformation || {
                width: 400,
                height: 400,
                crop: 'fill',
              },
            },
            (error, result) => {
              if (error) return reject(error);
              resolve(result);
            },
          )
          .end(file.buffer);
      },
    );
    this.em.assign(entity, { [field]: result.secure_url });
    await this.em.flush();
    return { url: result.secure_url };
  }

  async remove<T>(
    entity: EntityClass<T>,
    id: string | number,
    field: keyof T,
  ): Promise<void> {
    await new Promise<{ secure_url: string }>((resolve, reject) => {
      cloudinary.uploader.destroy(
        `${entity.name.toLowerCase()}/${id}-${String(field)}`,
        (error, result) => {
          if (error) return reject(error);
          resolve(result);
        },
      );
    });
    this.em.assign(entity, { [field]: null });
    await this.em.flush();
  }
}
