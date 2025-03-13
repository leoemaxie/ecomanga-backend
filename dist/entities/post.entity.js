"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "Post", {
    enumerable: true,
    get: function() {
        return Post;
    }
});
const _core = require("@mikro-orm/core");
const _baseentity = require("./base.entity");
const _userentity = require("./user.entity");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
let Post = class Post extends _baseentity.Base {
    // @OneToMany(() => Reaction, (reaction) => reaction.targetId)
    // reactions = new Collection<Reaction>(this);
    // @OneToMany(() => Comment, (comment) => comment.targetId)
    // comments = new Collection<Comment>(this);
    constructor(title, content, user){
        super();
        this.title = title;
        this.content = content;
        this.author = user;
        this.description = this.content.slice(0, 995) + '...';
        this.slug = convertToSlug(title);
    }
};
_ts_decorate([
    (0, _core.Property)({
        unique: true
    }),
    _ts_metadata("design:type", String)
], Post.prototype, "slug", void 0);
_ts_decorate([
    (0, _core.Property)({
        index: true
    }),
    _ts_metadata("design:type", String)
], Post.prototype, "title", void 0);
_ts_decorate([
    (0, _core.Property)({
        length: 1000
    }),
    _ts_metadata("design:type", String)
], Post.prototype, "description", void 0);
_ts_decorate([
    (0, _core.Property)({
        type: 'text',
        lazy: true
    }),
    _ts_metadata("design:type", String)
], Post.prototype, "content", void 0);
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", String)
], Post.prototype, "image", void 0);
_ts_decorate([
    (0, _core.ManyToOne)({}),
    _ts_metadata("design:type", typeof _userentity.User === "undefined" ? Object : _userentity.User)
], Post.prototype, "author", void 0);
Post = _ts_decorate([
    (0, _core.Entity)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String,
        typeof _userentity.User === "undefined" ? Object : _userentity.User
    ])
], Post);
function convertToSlug(text) {
    return text.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
}

//# sourceMappingURL=post.entity.js.map