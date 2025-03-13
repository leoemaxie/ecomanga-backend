import { Injectable, NotFoundException } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { Request } from 'express';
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

  async create(dto: CreateProductDto, user: User): Promise<Product> {
    const product = new Product({ ...dto, seller: user });
    await this.em.persistAndFlush(product);
    return product;
  }

  async findAll(
    req: Request,
    query: ProductQueryDto,
    userId: number,
  ): Promise<Product[]> {
    const products = await this.em.find(Product, {
      ...query,
      seller: userId,
    });
    return products;
  }

  async findOne(id: number, userId: number): Promise<Product> {
    const product = await this.em.findOne(Product, {
      id,
      seller: userId,
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }
    return product;
  }

  async update(
    id: number,
    userId: number,
    dto: UpdateProductDto,
  ): Promise<Product> {
    const product = await this.em.findOne(Product, {
      id,
      seller: userId,
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    this.em.assign(product, dto);
    await this.em.persistAndFlush(product);
    return product;
  }

  async delete(id: number, userId: number): Promise<Product> {
    const product = await this.em.findOne(Product, {
      id,
      seller: userId,
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }
    await this.em.removeAndFlush(product);
    return product;
  }

  async deleteAll(userId: number): Promise<void> {
    await this.em.nativeDelete(Product, { seller: userId });
  }
}
