"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "UserBadge", {
    enumerable: true,
    get: function() {
        return UserBadge;
    }
});
const _core = require("@mikro-orm/core");
const _baseentity = require("./base.entity");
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
let UserBadge = class UserBadge extends _baseentity.Base {
    constructor(user, badge){
        super(), this.visible = true;
        this.user = user;
        this.badge = badge;
    }
};
_ts_decorate([
    (0, _core.OneToOne)(),
    _ts_metadata("design:type", typeof _.Badge === "undefined" ? Object : _.Badge)
], UserBadge.prototype, "badge", void 0);
_ts_decorate([
    (0, _core.ManyToOne)(),
    _ts_metadata("design:type", typeof _.User === "undefined" ? Object : _.User)
], UserBadge.prototype, "user", void 0);
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", Boolean)
], UserBadge.prototype, "visible", void 0);
UserBadge = _ts_decorate([
    (0, _core.Entity)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _.User === "undefined" ? Object : _.User,
        typeof _.Badge === "undefined" ? Object : _.Badge
    ])
], UserBadge);

//# sourceMappingURL=user-badge.entity.js.map