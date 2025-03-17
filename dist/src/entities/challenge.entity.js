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
exports.Challenge = void 0;
const openapi = require("@nestjs/swagger");
const core_1 = require("@mikro-orm/core");
const base_entity_1 = require("./base.entity");
const user_entity_1 = require("./user.entity");
let Challenge = class Challenge extends base_entity_1.Base {
    name;
    description;
    image;
    points;
    creator;
    constructor(challenge = {}) {
        super();
        Object.assign(this, challenge);
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { name: { required: true, type: () => String }, description: { required: true, type: () => String }, image: { required: false, type: () => String }, points: { required: true, type: () => Number }, creator: { required: true, type: () => require("./user.entity").User } };
    }
};
exports.Challenge = Challenge;
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", String)
], Challenge.prototype, "name", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', lazy: true }),
    __metadata("design:type", String)
], Challenge.prototype, "description", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", String)
], Challenge.prototype, "image", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", Number)
], Challenge.prototype, "points", void 0);
__decorate([
    (0, core_1.ManyToOne)({
        serializer: (user) => user.username,
    }),
    __metadata("design:type", user_entity_1.User)
], Challenge.prototype, "creator", void 0);
exports.Challenge = Challenge = __decorate([
    (0, core_1.Entity)(),
    __metadata("design:paramtypes", [Object])
], Challenge);
//# sourceMappingURL=challenge.entity.js.map