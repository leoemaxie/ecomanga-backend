"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CommunityUser", {
    enumerable: true,
    get: function() {
        return CommunityUser;
    }
});
const _core = require("@mikro-orm/core");
const _baseentity = require("./base.entity");
const _constants = require("../common/constants");
const _ = require(".");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
let CommunityUser = class CommunityUser extends _baseentity.Base {
    constructor(...args){
        super(...args), this.role = _constants.CommunityRole.MEMBER;
    }
};
_ts_decorate([
    (0, _core.Enum)(()=>_constants.CommunityRole),
    _ts_metadata("design:type", typeof _constants.CommunityRole === "undefined" ? Object : _constants.CommunityRole)
], CommunityUser.prototype, "role", void 0);
_ts_decorate([
    (0, _core.ManyToMany)(),
    _ts_metadata("design:type", typeof _.User === "undefined" ? Object : _.User)
], CommunityUser.prototype, "user", void 0);
CommunityUser = _ts_decorate([
    (0, _core.Entity)()
], CommunityUser);

//# sourceMappingURL=community-user.entity.js.map