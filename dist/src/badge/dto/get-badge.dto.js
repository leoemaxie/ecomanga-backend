"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetBadgeDto = void 0;
const openapi = require("@nestjs/swagger");
const create_badge_dto_1 = require("./create-badge.dto");
class GetBadgeDto extends create_badge_dto_1.CreateBadgeDto {
    id;
    icon;
    issuerId;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Number }, icon: { required: true, type: () => String }, issuerId: { required: true, type: () => Number } };
    }
}
exports.GetBadgeDto = GetBadgeDto;
//# sourceMappingURL=get-badge.dto.js.map