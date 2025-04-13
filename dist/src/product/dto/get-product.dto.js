"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetProductDto = void 0;
const openapi = require("@nestjs/swagger");
const create_product_dto_1 = require("./create-product.dto");
class GetProductDto extends create_product_dto_1.CreateProductDto {
    id;
    rating;
    seller;
    carts;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Number }, rating: { required: true, type: () => Number }, seller: { required: true, type: () => String }, carts: { required: true, type: () => Number } };
    }
}
exports.GetProductDto = GetProductDto;
//# sourceMappingURL=get-product.dto.js.map