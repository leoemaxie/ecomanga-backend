"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    DeleteNotificationQueryDto: function() {
        return DeleteNotificationQueryDto;
    },
    GetNotificationQueryDto: function() {
        return GetNotificationQueryDto;
    }
});
const _dto = require("../../common/dto");
let GetNotificationQueryDto = class GetNotificationQueryDto extends _dto.BaseQueryDto {
};
let DeleteNotificationQueryDto = class DeleteNotificationQueryDto {
};

//# sourceMappingURL=notification-query.dto.js.map