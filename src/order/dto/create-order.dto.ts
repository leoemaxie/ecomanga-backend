import { IsPositive } from "class-validator";

export class CreateOrderDto {
    @IsPositive()
    cartId: number;
}
