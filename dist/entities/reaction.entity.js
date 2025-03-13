"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "Reaction", {
    enumerable: true,
    get: function() {
        return Reaction;
    }
});
const _core = require("@mikro-orm/core");
const _baseentity = require("./base.entity");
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
let Reaction = class Reaction extends _baseentity.Base {
    constructor(userId, targetId, type){
        super();
        this.userId = userId;
        this.targetId = targetId;
        this.type = type;
    }
};
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", Number)
], Reaction.prototype, "userId", void 0);
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", Object)
], Reaction.prototype, "targetId", void 0);
_ts_decorate([
    (0, _core.Enum)(()=>_constants.ReactionType),
    _ts_metadata("design:type", typeof _constants.ReactionType === "undefined" ? Object : _constants.ReactionType)
], Reaction.prototype, "type", void 0);
Reaction = _ts_decorate([
    (0, _core.Entity)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        Object,
        typeof _constants.ReactionType === "undefined" ? Object : _constants.ReactionType
    ])
], Reaction);

//# sourceMappingURL=reaction.entity.js.map