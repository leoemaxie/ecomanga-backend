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
exports.CommunityUser = void 0;
const openapi = require("@nestjs/swagger");
const core_1 = require("@mikro-orm/core");
const base_entity_1 = require("./base.entity");
const constants_1 = require("../common/constants");
const _1 = require(".");
let CommunityUser = class CommunityUser extends base_entity_1.Base {
    role = constants_1.CommunityRole.MEMBER;
    user;
    community;
    static _OPENAPI_METADATA_FACTORY() {
        return { role: { required: false, default: constants_1.CommunityRole.MEMBER, enum: require("../common/constants/index").CommunityRole }, user: { required: true, type: () => require("./user.entity").User }, community: { required: true, type: () => require("./community.entity").Community } };
    }
};
exports.CommunityUser = CommunityUser;
__decorate([
    (0, core_1.Enum)(() => constants_1.CommunityRole),
    __metadata("design:type", String)
], CommunityUser.prototype, "role", void 0);
__decorate([
    (0, core_1.ManyToMany)(),
    __metadata("design:type", _1.User)
], CommunityUser.prototype, "user", void 0);
exports.CommunityUser = CommunityUser = __decorate([
    (0, core_1.Entity)()
], CommunityUser);
//# sourceMappingURL=community-user.entity.js.map