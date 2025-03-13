"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "Notification", {
    enumerable: true,
    get: function() {
        return Notification;
    }
});
const _core = require("@mikro-orm/core");
const _baseentity = require("./base.entity");
const _userentity = require("./user.entity");
const _constants = require("../common/constants");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
let Notification = class Notification extends _baseentity.Base {
    constructor(...args){
        super(...args), this.priority = _constants.Priority.LOW, this.status = _constants.NotificationStatus.UNREAD;
    }
};
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", String)
], Notification.prototype, "title", void 0);
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", String)
], Notification.prototype, "description", void 0);
_ts_decorate([
    (0, _core.Enum)(()=>_constants.NotificationType),
    _ts_metadata("design:type", typeof _constants.NotificationType === "undefined" ? Object : _constants.NotificationType)
], Notification.prototype, "type", void 0);
_ts_decorate([
    (0, _core.Enum)(()=>_constants.Priority),
    _ts_metadata("design:type", typeof _constants.Priority === "undefined" ? Object : _constants.Priority)
], Notification.prototype, "priority", void 0);
_ts_decorate([
    (0, _core.Enum)(()=>_constants.NotificationStatus),
    _ts_metadata("design:type", typeof _constants.NotificationStatus === "undefined" ? Object : _constants.NotificationStatus)
], Notification.prototype, "status", void 0);
_ts_decorate([
    (0, _core.ManyToOne)(),
    _ts_metadata("design:type", typeof _userentity.User === "undefined" ? Object : _userentity.User)
], Notification.prototype, "user", void 0);
Notification = _ts_decorate([
    (0, _core.Entity)()
], Notification);

//# sourceMappingURL=notification.entity.js.map