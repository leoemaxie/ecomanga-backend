"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetBadgeDto = void 0;
const openapi = require("@nestjs/swagger");
class GetBadgeDto {
    id;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Number } };
    }
}
exports.GetBadgeDto = GetBadgeDto;
//# sourceMappingURL=get-badge.dto.js.map