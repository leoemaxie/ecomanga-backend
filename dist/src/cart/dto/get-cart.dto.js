"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetCartDto = void 0;
const openapi = require("@nestjs/swagger");
class GetCartDto {
    id;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String } };
    }
}
exports.GetCartDto = GetCartDto;
//# sourceMappingURL=get-cart.dto.js.map