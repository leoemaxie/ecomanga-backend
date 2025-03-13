import { Request } from 'express';
import { CreateCartDto, UpdateCartDto, CartQueryDto } from './dto';
import { CartService } from './cart.service';
import { User as UserEntity } from 'src/entities';
export declare class CartController {
    private readonly cartService;
    constructor(cartService: CartService);
    create(user: UserEntity, createCartDto: CreateCartDto): Promise<import("src/entities").Cart>;
    update(id: number, user: UserEntity, updateCartDto: UpdateCartDto): Promise<import("src/entities").Cart>;
    findAll(req: Request, userId: number, query: CartQueryDto): Promise<import("src/entities").Cart[]>;
    findOne(id: number, userId: number): Promise<import("src/entities").Cart>;
    remove(id: number, userId: number): Promise<void>;
    removeAll(userId: number): Promise<void>;
}
