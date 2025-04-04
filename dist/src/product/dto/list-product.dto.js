"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListProductDto = void 0;
const openapi = require("@nestjs/swagger");
const get_product_dto_1 = require("./get-product.dto");
class ListProductDto extends get_product_dto_1.GetProductDto {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.ListProductDto = ListProductDto;
//# sourceMappingURL=list-product.dto.js.map