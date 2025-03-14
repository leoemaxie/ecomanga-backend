"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetActivityDto = void 0;
const openapi = require("@nestjs/swagger");
const list_activity_dto_1 = require("./list-activity.dto");
class GetActivityDto extends list_activity_dto_1.ListActivityDto {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.GetActivityDto = GetActivityDto;
//# sourceMappingURL=get-activity.dto.js.map