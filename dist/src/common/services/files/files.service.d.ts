import { FileUploadResponseDto } from 'src/common/dto';
import { EntityData } from '@mikro-orm/core';
import { TransformationOptions } from 'cloudinary';
import { ConfigService } from '@nestjs/config';
import { EntityManager } from '@mikro-orm/postgresql';
export declare class FileService {
    private readonly configService;
    private readonly em;
    constructor(configService: ConfigService, em: EntityManager);
    upload<T>(entity: EntityData<T>, id: string | number, field: keyof T, file: Express.Multer.File, transformation?: TransformationOptions): Promise<FileUploadResponseDto>;
    remove<T>(entity: EntityData<T>, url: string, field: keyof T): Promise<void>;
}
