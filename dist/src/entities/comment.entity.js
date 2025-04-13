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
exports.Comment = void 0;
const openapi = require("@nestjs/swagger");
const core_1 = require("@mikro-orm/core");
const base_entity_1 = require("./base.entity");
const user_entity_1 = require("./user.entity");
let Comment = class Comment extends base_entity_1.Base {
    id = BigInt(1);
    targetId;
    parentId;
    content;
    user;
    constructor(user, content, targetId, parentId) {
        super();
        this.user = user;
        this.content = content;
        this.targetId = targetId;
        this.parentId = parentId;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: false, type: () => BigInt, default: BigInt(1) }, targetId: { required: true, type: () => Object }, parentId: { required: false, type: () => Object }, content: { required: true, type: () => String }, user: { required: true, type: () => require("./user.entity").User } };
    }
};
exports.Comment = Comment;
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", Object)
], Comment.prototype, "targetId", void 0);
__decorate([
    (0, core_1.Property)({ nullable: true }),
    __metadata("design:type", Object)
], Comment.prototype, "parentId", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], Comment.prototype, "content", void 0);
__decorate([
    (0, core_1.ManyToOne)(),
    __metadata("design:type", user_entity_1.User)
], Comment.prototype, "user", void 0);
exports.Comment = Comment = __decorate([
    (0, core_1.Entity)(),
    __metadata("design:paramtypes", [user_entity_1.User, String, Object, Object])
], Comment);
//# sourceMappingURL=comment.entity.js.map