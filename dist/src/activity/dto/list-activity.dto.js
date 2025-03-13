"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListActivityDto = void 0;
const openapi = require("@nestjs/swagger");
class ListActivityDto {
    id;
    name;
    description;
    priority;
    createdAt;
    updatedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, name: { required: true, type: () => String }, description: { required: true, type: () => String }, priority: { required: true, enum: require("../../common/constants/index").Priority }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date } };
    }
}
exports.ListActivityDto = ListActivityDto;
//# sourceMappingURL=list-activity.dto.js.map