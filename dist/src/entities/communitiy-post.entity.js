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
exports.CommunityPost = void 0;
const openapi = require("@nestjs/swagger");
const core_1 = require("@mikro-orm/core");
const post_entity_1 = require("./post.entity");
const user_entity_1 = require("./user.entity");
const community_entity_1 = require("./community.entity");
let CommunityPost = class CommunityPost extends post_entity_1.Post {
    community;
    constructor(title, content, user, community) {
        super(title, content, user);
        this.community = community;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { community: { required: true, type: () => require("./community.entity").Community } };
    }
};
exports.CommunityPost = CommunityPost;
__decorate([
    (0, core_1.ManyToOne)({
        serializer: (e) => {
            return {
                name: e.name,
                description: e.description,
                image: e.image,
            };
        },
    }),
    __metadata("design:type", community_entity_1.Community)
], CommunityPost.prototype, "community", void 0);
exports.CommunityPost = CommunityPost = __decorate([
    (0, core_1.Entity)(),
    __metadata("design:paramtypes", [String, String, user_entity_1.User, community_entity_1.Community])
], CommunityPost);
//# sourceMappingURL=communitiy-post.entity.js.map