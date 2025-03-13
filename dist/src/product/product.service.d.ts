import { EntityManager } from '@mikro-orm/postgresql';
import { Request } from 'express';
import { Product, User } from 'src/entities';
import { HelperService } from 'src/common/services';
import { CreateProductDto, ProductQueryDto, UpdateProductDto } from './dto';
export declare class ProductService {
    private readonly em;
    private readonly hs;
    constructor(em: EntityManager, hs: HelperService);
    create(dto: CreateProductDto, user: User): Promise<Product>;
    findAll(req: Request, query: ProductQueryDto, userId: number): Promise<Product[]>;
    findOne(id: number, userId: number): Promise<Product>;
    update(id: number, userId: number, dto: UpdateProductDto): Promise<Product>;
    delete(id: number, userId: number): Promise<Product>;
    deleteAll(userId: number): Promise<void>;
}
