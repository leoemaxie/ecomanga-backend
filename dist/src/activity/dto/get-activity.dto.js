"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetActivityDto = void 0;
const openapi = require("@nestjs/swagger");
class GetActivityDto {
    id;
    name;
    description;
    priority;
    createdAt;
    updatedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Number }, name: { required: true, type: () => String }, description: { required: true, type: () => String }, priority: { required: true, enum: require("../../common/constants/index").Priority }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date } };
    }
}
exports.GetActivityDto = GetActivityDto;
//# sourceMappingURL=get-activity.dto.js.map