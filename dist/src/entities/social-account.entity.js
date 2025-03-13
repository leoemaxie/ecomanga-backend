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
exports.SocialAccount = void 0;
const openapi = require("@nestjs/swagger");
const core_1 = require("@mikro-orm/core");
const base_entity_1 = require("./base.entity");
const user_entity_1 = require("./user.entity");
let SocialAccount = class SocialAccount extends base_entity_1.Base {
    providerId;
    provider;
    user;
    constructor(providerId, provider, user) {
        super();
        this.providerId = providerId;
        this.provider = provider;
        this.user = user;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { providerId: { required: true, type: () => String }, provider: { required: true, type: () => String }, user: { required: true, type: () => require("./user.entity").User } };
    }
};
exports.SocialAccount = SocialAccount;
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", String)
], SocialAccount.prototype, "providerId", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", String)
], SocialAccount.prototype, "provider", void 0);
__decorate([
    (0, core_1.ManyToOne)(() => user_entity_1.User),
    __metadata("design:type", user_entity_1.User)
], SocialAccount.prototype, "user", void 0);
exports.SocialAccount = SocialAccount = __decorate([
    (0, core_1.Entity)(),
    __metadata("design:paramtypes", [String, String, user_entity_1.User])
], SocialAccount);
//# sourceMappingURL=social-account.entity.js.map