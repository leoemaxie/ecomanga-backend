import { EntityManager } from '@mikro-orm/postgresql';
import { Product, User } from 'src/entities';
import { FileService } from 'src/common/services';
import { CreateProductDto, ProductQueryDto, UpdateProductDto } from './dto';
export declare class ProductService {
    private readonly em;
    private readonly fs;
    constructor(em: EntityManager, fs: FileService);
    create(dto: CreateProductDto, user: User): Promise<Product>;
    findAll(query: ProductQueryDto, userId: number): Promise<Product[]>;
    findOne(id: number, userId: number): Promise<Product>;
    update(id: number, userId: number, dto: UpdateProductDto): Promise<Product>;
    updateProductImage(id: number, userId: number, image: Express.Multer.File): Promise<import("../common/dto").FileUploadResponseDto>;
    removeProductImage(id: number, userId: number): Promise<void>;
    delete(id: number, userId: number): Promise<void>;
    deleteAll(userId: number): Promise<void>;
}
