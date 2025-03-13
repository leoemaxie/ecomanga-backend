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
exports.Follower = void 0;
const openapi = require("@nestjs/swagger");
const core_1 = require("@mikro-orm/core");
const base_entity_1 = require("./base.entity");
const user_entity_1 = require("./user.entity");
let Follower = class Follower extends base_entity_1.Base {
    follower;
    following;
    constructor(follower, following) {
        super();
        this.follower = follower;
        this.following = following;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { follower: { required: true, type: () => require("./user.entity").User }, following: { required: true, type: () => require("./user.entity").User } };
    }
};
exports.Follower = Follower;
__decorate([
    (0, core_1.ManyToOne)(),
    __metadata("design:type", user_entity_1.User)
], Follower.prototype, "follower", void 0);
__decorate([
    (0, core_1.ManyToOne)(),
    __metadata("design:type", user_entity_1.User)
], Follower.prototype, "following", void 0);
exports.Follower = Follower = __decorate([
    (0, core_1.Entity)(),
    __metadata("design:paramtypes", [user_entity_1.User, user_entity_1.User])
], Follower);
//# sourceMappingURL=follower.entity.js.map