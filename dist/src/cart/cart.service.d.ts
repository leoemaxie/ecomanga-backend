import { EntityManager } from '@mikro-orm/postgresql';
import { Request } from 'express';
import { HelperService } from 'src/common/services';
import { Cart, User } from 'src/entities';
import { CreateCartDto, CartQueryDto, UpdateCartDto } from './dto';
export declare class CartService {
    private readonly em;
    private readonly hs;
    constructor(em: EntityManager, hs: HelperService);
    create(dto: CreateCartDto, user: User): Promise<Cart>;
    update(id: number, userId: number, dto: UpdateCartDto): Promise<Cart>;
    getOne(id: number, userId: number): Promise<Cart>;
    findAll(req: Request, query: CartQueryDto, userId: number): Promise<Cart[]>;
    delete(id: number, userId: number): Promise<void>;
    deleteAll(userId: number): Promise<void>;
}
