import { CreateProductDto } from "./create-product.dto";

export class GetProductDto extends CreateProductDto {
    id: number;
    rating: number;
    seller: string;
    carts: number;
}
