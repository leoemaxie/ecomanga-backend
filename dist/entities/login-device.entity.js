"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "LoginDevice", {
    enumerable: true,
    get: function() {
        return LoginDevice;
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
let LoginDevice = class LoginDevice extends _baseentity.Base {
    constructor(partial){
        super();
        Object.assign(this, partial);
    }
};
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", String)
], LoginDevice.prototype, "name", void 0);
_ts_decorate([
    (0, _core.Enum)(()=>_constants.DeviceType),
    _ts_metadata("design:type", typeof _constants.DeviceType === "undefined" ? Object : _constants.DeviceType)
], LoginDevice.prototype, "type", void 0);
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", String)
], LoginDevice.prototype, "loginIp", void 0);
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], LoginDevice.prototype, "loginTime", void 0);
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", String)
], LoginDevice.prototype, "loginLocation", void 0);
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], LoginDevice.prototype, "lastLogin", void 0);
_ts_decorate([
    (0, _core.ManyToOne)(),
    _ts_metadata("design:type", typeof _userentity.User === "undefined" ? Object : _userentity.User)
], LoginDevice.prototype, "user", void 0);
LoginDevice = _ts_decorate([
    (0, _core.Entity)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Partial === "undefined" ? Object : Partial
    ])
], LoginDevice);

//# sourceMappingURL=login-device.entity.js.map