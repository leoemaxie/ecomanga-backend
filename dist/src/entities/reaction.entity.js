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
exports.Reaction = void 0;
const openapi = require("@nestjs/swagger");
const core_1 = require("@mikro-orm/core");
const base_entity_1 = require("./base.entity");
const constants_1 = require("../common/constants");
let Reaction = class Reaction extends base_entity_1.Base {
    userId;
    targetId;
    type;
    constructor(userId, targetId, type) {
        super();
        this.userId = userId;
        this.targetId = targetId;
        this.type = type;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { userId: { required: true, type: () => Number }, targetId: { required: true, type: () => Object }, type: { required: true, enum: require("../common/constants/index").ReactionType } };
    }
};
exports.Reaction = Reaction;
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", Number)
], Reaction.prototype, "userId", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", Object)
], Reaction.prototype, "targetId", void 0);
__decorate([
    (0, core_1.Enum)(() => constants_1.ReactionType),
    __metadata("design:type", String)
], Reaction.prototype, "type", void 0);
exports.Reaction = Reaction = __decorate([
    (0, core_1.Entity)(),
    __metadata("design:paramtypes", [Number, Object, String])
], Reaction);
//# sourceMappingURL=reaction.entity.js.map