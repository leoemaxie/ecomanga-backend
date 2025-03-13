"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "UserLogin", {
    enumerable: true,
    get: function() {
        return UserLogin;
    }
});
const _core = require("@mikro-orm/core");
const _baseentity = require("./base.entity");
const _ = require(".");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
let UserLogin = class UserLogin extends _baseentity.Base {
};
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], UserLogin.prototype, "lastLogin", void 0);
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", String)
], UserLogin.prototype, "lastLoginIp", void 0);
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", String)
], UserLogin.prototype, "lastLoginLocation", void 0);
_ts_decorate([
    (0, _core.ManyToOne)(),
    _ts_metadata("design:type", typeof _.LoginDevice === "undefined" ? Object : _.LoginDevice)
], UserLogin.prototype, "sessions", void 0);
_ts_decorate([
    (0, _core.ManyToOne)({
        deleteRule: 'cascade'
    }),
    _ts_metadata("design:type", typeof _.User === "undefined" ? Object : _.User)
], UserLogin.prototype, "user", void 0);
UserLogin = _ts_decorate([
    (0, _core.Entity)()
], UserLogin);

//# sourceMappingURL=user-login.entity.js.map