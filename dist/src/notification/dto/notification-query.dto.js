"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeleteNotificationQueryDto = exports.GetNotificationQueryDto = void 0;
const openapi = require("@nestjs/swagger");
const dto_1 = require("../../common/dto");
class GetNotificationQueryDto extends dto_1.BaseQueryDto {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.GetNotificationQueryDto = GetNotificationQueryDto;
class DeleteNotificationQueryDto {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.DeleteNotificationQueryDto = DeleteNotificationQueryDto;
//# sourceMappingURL=notification-query.dto.js.map