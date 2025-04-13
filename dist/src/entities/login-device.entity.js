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
exports.LoginDevice = void 0;
const openapi = require("@nestjs/swagger");
const core_1 = require("@mikro-orm/core");
const base_entity_1 = require("./base.entity");
const user_entity_1 = require("./user.entity");
const constants_1 = require("../common/constants");
let LoginDevice = class LoginDevice extends base_entity_1.Base {
    name;
    type;
    loginIp;
    loginTime;
    loginLocation;
    lastLogin;
    user;
    constructor(partial) {
        super();
        Object.assign(this, partial);
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { name: { required: true, type: () => String }, type: { required: true, enum: require("../common/constants/index").DeviceType }, loginIp: { required: true, type: () => String }, loginTime: { required: true, type: () => Date }, loginLocation: { required: true, type: () => String }, lastLogin: { required: true, type: () => Date }, user: { required: true, type: () => require("./user.entity").User } };
    }
};
exports.LoginDevice = LoginDevice;
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", String)
], LoginDevice.prototype, "name", void 0);
__decorate([
    (0, core_1.Enum)(() => constants_1.DeviceType),
    __metadata("design:type", String)
], LoginDevice.prototype, "type", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", String)
], LoginDevice.prototype, "loginIp", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", Date)
], LoginDevice.prototype, "loginTime", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", String)
], LoginDevice.prototype, "loginLocation", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", Date)
], LoginDevice.prototype, "lastLogin", void 0);
__decorate([
    (0, core_1.ManyToOne)({ deleteRule: 'cascade' }),
    __metadata("design:type", user_entity_1.User)
], LoginDevice.prototype, "user", void 0);
exports.LoginDevice = LoginDevice = __decorate([
    (0, core_1.Entity)(),
    __metadata("design:paramtypes", [Object])
], LoginDevice);
//# sourceMappingURL=login-device.entity.js.map