import { Injectable } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { Request } from 'express';
import { HelperService } from 'src/common/services';
import { MappedData } from 'src/common/dto';
import { Cart, User } from 'src/entities';
import { CreateCartDto, CartQueryDto, UpdateCartDto } from './dto';

@Injectable()
export class CartService {
  constructor(
    private readonly em: EntityManager,
    private readonly hs: HelperService,
  ) {}

  async create(dto: CreateCartDto, user: User): Promise<MappedData<Cart>> {
    const cart = new Cart({ ...dto, user });
    await this.em.persistAndFlush(cart);
    return this.hs.mapData(cart);
  }

  async update(
    id: number,
    userId: number,
    dto: UpdateCartDto,
  ): Promise<MappedData<Cart>> {
    const cart = await this.em.findOneOrFail(Cart, { id, user: userId });
    this.em.assign(cart, dto);
    await this.em.persistAndFlush(cart);
    return this.hs.mapData(cart);
  }

  async getOne(id: number, userId: number): Promise<MappedData<Cart>> {
    const cart = await this.em.findOneOrFail(Cart, { id, user: userId });
    return this.hs.mapData(cart);
  }

  async findAll(
    req: Request,
    query: CartQueryDto,
    userId: number,
  ): Promise<MappedData<Cart[]>> {
    const [carts, count] = await this.em.findAndCount(Cart, {
      ...query,
      user: userId,
    });
    return this.hs.paginate(
      carts,
      this.hs.computePagination(req, query, count),
    );
  }

  async delete(id: number, userId: number): Promise<MappedData<Cart>> {
    const cart = await this.em.findOneOrFail(Cart, { id, user: userId });
    await this.em.removeAndFlush(cart);
    return this.hs.mapData(cart);
  }

  async deleteAll(userId: number): Promise<void> {
    await this.em.nativeDelete(Cart, { user: userId });
  }
}
