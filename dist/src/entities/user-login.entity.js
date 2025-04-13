"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserLogin = void 0;
const openapi = require("@nestjs/swagger");
const core_1 = require("@mikro-orm/core");
const base_entity_1 = require("./base.entity");
const _1 = require(".");
let UserLogin = class UserLogin extends base_entity_1.Base {
    lastLogin;
    lastLoginIp;
    lastLoginLocation;
    sessions;
    user;
    static _OPENAPI_METADATA_FACTORY() {
        return { lastLogin: { required: false, type: () => Date }, lastLoginIp: { required: false, type: () => String }, lastLoginLocation: { required: false, type: () => String }, sessions: { required: true, type: () => require("./login-device.entity").LoginDevice }, user: { required: true, type: () => require("./user.entity").User } };
    }
};
exports.UserLogin = UserLogin;
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", Date)
], UserLogin.prototype, "lastLogin", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", String)
], UserLogin.prototype, "lastLoginIp", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", String)
], UserLogin.prototype, "lastLoginLocation", void 0);
__decorate([
    (0, core_1.ManyToOne)(),
    __metadata("design:type", _1.LoginDevice)
], UserLogin.prototype, "sessions", void 0);
__decorate([
    (0, core_1.ManyToOne)({ deleteRule: 'cascade' }),
    __metadata("design:type", _1.User)
], UserLogin.prototype, "user", void 0);
exports.UserLogin = UserLogin = __decorate([
    (0, core_1.Entity)()
], UserLogin);
//# sourceMappingURL=user-login.entity.js.map