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
exports.Community = void 0;
const openapi = require("@nestjs/swagger");
const core_1 = require("@mikro-orm/core");
const base_entity_1 = require("./base.entity");
const user_entity_1 = require("./user.entity");
const constants_1 = require("../common/constants");
let Community = class Community extends base_entity_1.Base {
    name;
    description;
    image;
    type;
    rating;
    creator;
    members = new core_1.Collection(this);
    constructor(partial) {
        super();
        Object.assign(this, partial);
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { name: { required: true, type: () => String }, description: { required: true, type: () => String }, image: { required: false, type: () => String }, type: { required: true, enum: require("../common/constants/index").CommunityType }, rating: { required: false, type: () => Number }, creator: { required: true, type: () => require("./user.entity").User }, members: { required: true, type: () => Object, default: new core_1.Collection(this) } };
    }
};
exports.Community = Community;
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", String)
], Community.prototype, "name", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", String)
], Community.prototype, "description", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", String)
], Community.prototype, "image", void 0);
__decorate([
    (0, core_1.Enum)(),
    __metadata("design:type", String)
], Community.prototype, "type", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", Number)
], Community.prototype, "rating", void 0);
__decorate([
    (0, core_1.ManyToOne)({
        deleteRule: 'set null',
        serializer: (creator) => creator.username,
    }),
    __metadata("design:type", user_entity_1.User)
], Community.prototype, "creator", void 0);
__decorate([
    (0, core_1.ManyToMany)(),
    __metadata("design:type", Object)
], Community.prototype, "members", void 0);
exports.Community = Community = __decorate([
    (0, core_1.Entity)(),
    __metadata("design:paramtypes", [Object])
], Community);
//# sourceMappingURL=community.entity.js.map