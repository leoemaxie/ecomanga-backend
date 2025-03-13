"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateBadgeDto = void 0;
const openapi = require("@nestjs/swagger");
class CreateBadgeDto {
    name;
    icon;
    description;
    static _OPENAPI_METADATA_FACTORY() {
        return { name: { required: true, type: () => String }, icon: { required: true, type: () => String }, description: { required: true, type: () => String } };
    }
}
exports.CreateBadgeDto = CreateBadgeDto;
//# sourceMappingURL=create-badge.dto.js.map