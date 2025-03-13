"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "Comment", {
    enumerable: true,
    get: function() {
        return Comment;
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
let Comment = class Comment extends _baseentity.Base {
    // @OneToMany(() => Reaction, (reaction) => reaction.targetId)
    // reactions = new Collection<Reaction>(this);
    constructor(user, content, targetId, parentId){
        super(), this.id = BigInt(1);
        this.user = user;
        this.content = content;
        this.targetId = targetId;
        this.parentId = parentId;
    }
};
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", Object)
], Comment.prototype, "targetId", void 0);
_ts_decorate([
    (0, _core.Property)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], Comment.prototype, "parentId", void 0);
_ts_decorate([
    (0, _core.Property)({
        type: 'text'
    }),
    _ts_metadata("design:type", String)
], Comment.prototype, "content", void 0);
_ts_decorate([
    (0, _core.ManyToOne)(),
    _ts_metadata("design:type", typeof _userentity.User === "undefined" ? Object : _userentity.User)
], Comment.prototype, "user", void 0);
Comment = _ts_decorate([
    (0, _core.Entity)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _userentity.User === "undefined" ? Object : _userentity.User,
        String,
        Object,
        Object
    ])
], Comment);

//# sourceMappingURL=comment.entity.js.map