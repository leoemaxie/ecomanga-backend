"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetCommunityDto = void 0;
const openapi = require("@nestjs/swagger");
class GetCommunityDto {
    id;
    name;
    description;
    image;
    createdAt;
    updatedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, name: { required: true, type: () => String }, description: { required: true, type: () => String }, image: { required: true, type: () => String }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date } };
    }
}
exports.GetCommunityDto = GetCommunityDto;
//# sourceMappingURL=get-community.dto.js.map