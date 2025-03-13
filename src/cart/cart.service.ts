import { Injectable } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { Request } from 'express';
import { HelperService } from 'src/common/services';
import { Cart, User } from 'src/entities';
import { CreateCartDto, CartQueryDto, UpdateCartDto } from './dto';

@Injectable()
export class CartService {
  constructor(
    private readonly em: EntityManager,
    private readonly hs: HelperService,
  ) {}

  async create(dto: CreateCartDto, user: User): Promise<Cart> {
    const cart = new Cart({ ...dto, user });
    await this.em.persistAndFlush(cart);
    return cart;
  }

  async update(id: number, userId: number, dto: UpdateCartDto): Promise<Cart> {
    const cart = await this.em.findOneOrFail(Cart, { id, user: userId });
    this.em.assign(cart, dto);
    await this.em.persistAndFlush(cart);
    return cart;
  }

  async getOne(id: number, userId: number): Promise<Cart> {
    const cart = await this.em.findOneOrFail(Cart, { id, user: userId });
    return cart;
  }

  async findAll(
    req: Request,
    query: CartQueryDto,
    userId: number,
  ): Promise<Cart[]> {
    const carts = await this.em.find(Cart, {
      ...query,
      user: userId,
    });
    return carts;
  }

  async delete(id: number, userId: number): Promise<void> {
    const cart = await this.em.findOneOrFail(Cart, { id, user: userId });
    await this.em.removeAndFlush(cart);
  }

  async deleteAll(userId: number): Promise<void> {
    await this.em.nativeDelete(Cart, { user: userId });
  }
}
