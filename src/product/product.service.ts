import { Injectable } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { CreateProductDto, UpdateProductDto } from './dto';
import { Product } from 'src/entities/product.entity';
import { HelperService } from 'src/common/services';

@Injectable()
export class ProductService {
  constructor(
    private readonly em: EntityManager,
    private readonly hs: HelperService,
  ) {}

  async create(dto: CreateProductDto) {
    const product = this.em.create(Product, dto);
    await this.em.persistAndFlush(product);
    return product;
  }

  async findAll() {
    return this.em.find(Product, {});
  }

  async findOne(id: number) {
    return this.em.findOne(Product, { id });
  }

  async update(id: number, dto: UpdateProductDto) {
    const product = await this.em.findOne(Product, id);
    this.em.assign(product, dto);
    await this.em.persistAndFlush(product);
    return product;
  }

  async remove(id: number) {
    const product = await this.em.findOne(Product, { id });
    await this.em.removeAndFlush(product);
  }
}
