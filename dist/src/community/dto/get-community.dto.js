"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetCommunityDto = void 0;
const openapi = require("@nestjs/swagger");
class GetCommunityDto {
    id;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String } };
    }
}
exports.GetCommunityDto = GetCommunityDto;
//# sourceMappingURL=get-community.dto.js.map