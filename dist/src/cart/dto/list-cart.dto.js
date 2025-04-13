"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListCartDto = void 0;
const openapi = require("@nestjs/swagger");
class ListCartDto {
    id;
    name;
    price;
    quantity;
    total;
    createdAt;
    updatedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, name: { required: true, type: () => String }, price: { required: true, type: () => Number }, quantity: { required: true, type: () => Number }, total: { required: true, type: () => Number }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date } };
    }
}
exports.ListCartDto = ListCartDto;
//# sourceMappingURL=list-cart.dto.js.map