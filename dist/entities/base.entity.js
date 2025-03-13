"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "Base", {
    enumerable: true,
    get: function() {
        return Base;
    }
});
const _core = require("@mikro-orm/core");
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
_constants.timePeriodFilters.forEach((filter)=>(0, _core.Filter)(filter));
let Base = class Base extends _core.BaseEntity {
    constructor(...args){
        super(...args), this.createdAt = new Date(), this.updatedAt = new Date();
    }
};
_ts_decorate([
    (0, _core.Property)({
        primary: true,
        autoincrement: true
    }),
    _ts_metadata("design:type", Object)
], Base.prototype, "id", void 0);
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], Base.prototype, "createdAt", void 0);
_ts_decorate([
    (0, _core.Property)({
        onUpdate: ()=>new Date()
    }),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], Base.prototype, "updatedAt", void 0);
Base = _ts_decorate([
    (0, _core.Filter)({
        name: 'soft-delete',
        cond: {
            deletedAt: null
        }
    })
], Base);

//# sourceMappingURL=base.entity.js.map