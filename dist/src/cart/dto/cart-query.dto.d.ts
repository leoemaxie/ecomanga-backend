import { BaseQueryDto } from 'src/common/dto';
export declare class CartQueryDto extends BaseQueryDto {
    productId: number;
    userId: number;
    quantity: number;
    price: number;
    total: number;
}
