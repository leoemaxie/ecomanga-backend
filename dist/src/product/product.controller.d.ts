import { Request } from 'express';
import { CreateProductDto, ProductQueryDto, UpdateProductDto } from './dto';
import { ProductService } from './product.service';
import { User as UserEntity } from 'src/entities';
export declare class ProductController {
    private readonly productService;
    constructor(productService: ProductService);
    create(user: UserEntity, createProductDto: CreateProductDto): Promise<import("src/entities").Product>;
    update(id: number, userId: number, updateProductDto: UpdateProductDto): Promise<import("src/entities").Product>;
    findAll(req: Request, userId: number, query: ProductQueryDto): Promise<import("src/entities").Product[]>;
    findOne(id: number, userId: number): Promise<import("src/entities").Product>;
    remove(id: number, userId: number): Promise<import("src/entities").Product>;
    removeAll(userId: number): Promise<void>;
}
