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
exports.Badge = void 0;
const openapi = require("@nestjs/swagger");
const core_1 = require("@mikro-orm/core");
const base_entity_1 = require("./base.entity");
const user_entity_1 = require("./user.entity");
const constants_1 = require("../common/constants");
let Badge = class Badge extends base_entity_1.Base {
    name;
    icon;
    description;
    issuer;
    constructor(dto) {
        super();
        Object.assign(this, dto);
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { name: { required: true, type: () => String }, icon: { required: true, type: () => String }, description: { required: true, type: () => String }, issuer: { required: true, type: () => require("./user.entity").User } };
    }
};
exports.Badge = Badge;
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", String)
], Badge.prototype, "name", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", String)
], Badge.prototype, "icon", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], Badge.prototype, "description", void 0);
__decorate([
    (0, core_1.ManyToOne)({ deleteRule: 'set null', check: `role === ${constants_1.Role.ADMIN}` }),
    __metadata("design:type", user_entity_1.User)
], Badge.prototype, "issuer", void 0);
exports.Badge = Badge = __decorate([
    (0, core_1.Entity)(),
    __metadata("design:paramtypes", [Object])
], Badge);
//# sourceMappingURL=badge.entity.js.map