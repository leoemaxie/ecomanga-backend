"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "Community", {
    enumerable: true,
    get: function() {
        return Community;
    }
});
const _core = require("@mikro-orm/core");
const _baseentity = require("./base.entity");
const _userentity = require("./user.entity");
const _constants = require("../common/constants");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
let Community = class Community extends _baseentity.Base {
    constructor(partial){
        super(), this.members = new _core.Collection(this);
        Object.assign(this, partial);
    }
};
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", String)
], Community.prototype, "name", void 0);
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", String)
], Community.prototype, "description", void 0);
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", String)
], Community.prototype, "image", void 0);
_ts_decorate([
    (0, _core.Enum)(),
    _ts_metadata("design:type", typeof _constants.CommunityType === "undefined" ? Object : _constants.CommunityType)
], Community.prototype, "type", void 0);
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", Number)
], Community.prototype, "rating", void 0);
_ts_decorate([
    (0, _core.ManyToOne)(),
    _ts_metadata("design:type", typeof _userentity.User === "undefined" ? Object : _userentity.User)
], Community.prototype, "creator", void 0);
_ts_decorate([
    (0, _core.ManyToMany)()
], Community.prototype, "members", void 0);
Community = _ts_decorate([
    (0, _core.Entity)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Partial === "undefined" ? Object : Partial
    ])
], Community);

//# sourceMappingURL=community.entity.js.map