"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetAddressDto = void 0;
const openapi = require("@nestjs/swagger");
class GetAddressDto {
    id;
    createdAt;
    updatedAt;
    address;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Number }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date }, address: { required: true, type: () => require("../../../entities/address.entity").Address } };
    }
}
exports.GetAddressDto = GetAddressDto;
//# sourceMappingURL=get-address.dto.js.map