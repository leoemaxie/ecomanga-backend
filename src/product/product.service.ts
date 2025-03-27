import { Injectable } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { Product, User } from 'src/entities';
import { FileService } from 'src/common/services';
import { CreateProductDto, ProductQueryDto, UpdateProductDto } from './dto';

@Injectable()
export class ProductService {
  constructor(
    private readonly em: EntityManager,
    private readonly fs: FileService,
  ) {}

  async create(dto: CreateProductDto, user: User): Promise<Product> {
    const product = new Product({ ...dto, seller: user });
    await this.em.persistAndFlush(product);
    return product;
  }

  async findAll(query: ProductQueryDto, userId: number): Promise<Product[]> {
    const products = await this.em.find(Product, {
      seller: userId,
    });
    return products;
  }

  async findOne(id: number, userId: number): Promise<Product> {
    const product = await this.em.findOneOrFail(Product, {
      id,
      seller: userId,
    });
    return product;
  }

  async update(
    id: number,
    userId: number,
    dto: UpdateProductDto,
  ): Promise<Product> {
    const product = await this.em.findOneOrFail(Product, {
      id,
      seller: userId,
    });
    this.em.assign(product, dto);
    await this.em.persistAndFlush(product);
    return product;
  }

  async updateProductImage(
    id: number,
    userId: number,
    image: Express.Multer.File,
  ) {
    const product = await this.em.findOneOrFail(Product, {
      id,
      seller: userId,
    });
    return this.fs.upload(product, id, 'image', image);
  }

  async removeProductImage(id: number, userId: number) {
    const product = await this.em.findOneOrFail(Product, {
      id,
      seller: userId,
    });
    return this.fs.remove(product, product.image, 'image');
  }

  async delete(id: number, userId: number): Promise<Product> {
    const product = await this.em.findOneOrFail(Product, {
      id,
      seller: userId,
    });
    await this.em.removeAndFlush(product);
    return product;
  }

  async deleteAll(userId: number): Promise<void> {
    await this.em.nativeDelete(Product, { seller: userId });
  }
}
