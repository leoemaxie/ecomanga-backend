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
exports.Post = void 0;
const openapi = require("@nestjs/swagger");
const core_1 = require("@mikro-orm/core");
const base_entity_1 = require("./base.entity");
const user_entity_1 = require("./user.entity");
let Post = class Post extends base_entity_1.Base {
    slug;
    title;
    description;
    content;
    image;
    author;
    async persistSlug() {
        this.slug = convertToSlug(this.title) + '-' + this.id;
    }
    constructor(title, content, user) {
        super();
        this.title = title;
        this.content = content;
        this.author = user;
        this.description = this.content.slice(0, 995) + '...';
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { slug: { required: false, type: () => String }, title: { required: true, type: () => String }, description: { required: false, type: () => String }, content: { required: true, type: () => String }, image: { required: false, type: () => String }, author: { required: true, type: () => require("./user.entity").User } };
    }
};
exports.Post = Post;
__decorate([
    (0, core_1.Property)({ unique: true }),
    __metadata("design:type", String)
], Post.prototype, "slug", void 0);
__decorate([
    (0, core_1.Property)({ index: true }),
    __metadata("design:type", String)
], Post.prototype, "title", void 0);
__decorate([
    (0, core_1.Property)({ length: 1000 }),
    __metadata("design:type", String)
], Post.prototype, "description", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', lazy: true }),
    __metadata("design:type", String)
], Post.prototype, "content", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", String)
], Post.prototype, "image", void 0);
__decorate([
    (0, core_1.ManyToOne)({ deleteRule: 'cascade', serializer: (e) => {
            return {
                username: e.username,
                firstName: e.firstName,
                lastName: e.lastName,
                picture: e.picture,
            };
        } }),
    __metadata("design:type", user_entity_1.User)
], Post.prototype, "author", void 0);
__decorate([
    (0, core_1.AfterCreate)(),
    (0, core_1.AfterUpdate)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], Post.prototype, "persistSlug", null);
exports.Post = Post = __decorate([
    (0, core_1.Entity)(),
    __metadata("design:paramtypes", [String, String, user_entity_1.User])
], Post);
function convertToSlug(text) {
    return text
        .toLowerCase()
        .replace(/ /g, '-')
        .replace(/[^\w-]+/g, '');
}
//# sourceMappingURL=post.entity.js.map