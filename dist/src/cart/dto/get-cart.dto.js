"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetCartDto = void 0;
const openapi = require("@nestjs/swagger");
const list_cart_dto_1 = require("./list-cart.dto");
class GetCartDto extends list_cart_dto_1.ListCartDto {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.GetCartDto = GetCartDto;
//# sourceMappingURL=get-cart.dto.js.map