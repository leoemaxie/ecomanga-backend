"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "UserChallenge", {
    enumerable: true,
    get: function() {
        return UserChallenge;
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
let UserChallenge = class UserChallenge extends _baseentity.Base {
};
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", String)
], UserChallenge.prototype, "challengeId", void 0);
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", Boolean)
], UserChallenge.prototype, "completed", void 0);
_ts_decorate([
    (0, _core.ManyToOne)(),
    _ts_metadata("design:type", typeof _userentity.User === "undefined" ? Object : _userentity.User)
], UserChallenge.prototype, "user", void 0);
UserChallenge = _ts_decorate([
    (0, _core.Entity)()
], UserChallenge);

//# sourceMappingURL=user-challenge.entity.js.map