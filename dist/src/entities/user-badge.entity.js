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
exports.UserBadge = void 0;
const openapi = require("@nestjs/swagger");
const core_1 = require("@mikro-orm/core");
const base_entity_1 = require("./base.entity");
const _1 = require(".");
let UserBadge = class UserBadge extends base_entity_1.Base {
    badge;
    user;
    visible = true;
    constructor(user, badge) {
        super();
        this.user = user;
        this.badge = badge;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { badge: { required: true, type: () => require("./badge.entity").Badge }, user: { required: true, type: () => require("./user.entity").User }, visible: { required: false, type: () => Boolean, default: true } };
    }
};
exports.UserBadge = UserBadge;
__decorate([
    (0, core_1.OneToOne)(),
    __metadata("design:type", _1.Badge)
], UserBadge.prototype, "badge", void 0);
__decorate([
    (0, core_1.ManyToOne)(),
    __metadata("design:type", _1.User)
], UserBadge.prototype, "user", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", Boolean)
], UserBadge.prototype, "visible", void 0);
exports.UserBadge = UserBadge = __decorate([
    (0, core_1.Entity)(),
    __metadata("design:paramtypes", [_1.User, _1.Badge])
], UserBadge);
//# sourceMappingURL=user-badge.entity.js.map