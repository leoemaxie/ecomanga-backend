import { Injectable } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { Request } from 'express';
import { MappedData, PaginatedResponseDto } from 'src/common/dto';
import { Product, User } from 'src/entities';
import { HelperService } from 'src/common/services';
import {
  CreateProductDto,
  GetProductDto,
  ListProductDto,
  ProductQueryDto,
  UpdateProductDto,
} from './dto';

@Injectable()
export class ProductService {
  constructor(
    private readonly em: EntityManager,
    private readonly hs: HelperService,
  ) {}

  async create(
    dto: CreateProductDto,
    user: User,
  ): Promise<MappedData<Product>> {
    const product = new Product({ ...dto, seller: user });
    await this.em.persistAndFlush(product);
    return this.hs.mapData(product);
  }

  async findAll(
    req: Request,
    query: ProductQueryDto,
    userId: number,
  ): Promise<PaginatedResponseDto<Product>> {
    const [products, count] = await this.em.findAndCount(Product, {
      ...query,
      seller: userId,
    });
    return this.hs.paginate(
      products,
      this.hs.computePagination(req, query, count),
    );
  }

  async findOne(id: number, userId: number): Promise<MappedData<Product>> {
    const product = await this.em.findOneOrFail(Product, {
      id,
      seller: userId,
    });
    return this.hs.mapData(product);
  }

  async update(
    id: number,
    userId: number,
    dto: UpdateProductDto,
  ): Promise<MappedData<Product>> {
    const product = await this.em.findOneOrFail(Product, {
      id,
      seller: userId,
    });
    this.em.assign(product, dto);
    await this.em.persistAndFlush(product);
    return this.hs.mapData(product);
  }

  async delete(id: number, userId: number): Promise<MappedData<Product>> {
    const product = await this.em.findOneOrFail(Product, {
      id,
      seller: userId,
    });
    await this.em.removeAndFlush(product);
    return this.hs.mapData(product);
  }

  async deleteAll(userId: number): Promise<void> {
    await this.em.nativeDelete(Product, { seller: userId });
  }
}
