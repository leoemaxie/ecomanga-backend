"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "BillingAddress", {
    enumerable: true,
    get: function() {
        return BillingAddress;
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
let BillingAddress = class BillingAddress extends _baseentity.Base {
    constructor(address){
        super();
        this.address = address;
    }
};
_ts_decorate([
    (0, _core.Embedded)(),
    _ts_metadata("design:type", typeof _.Address === "undefined" ? Object : _.Address)
], BillingAddress.prototype, "address", void 0);
_ts_decorate([
    (0, _core.OneToOne)(),
    _ts_metadata("design:type", typeof _.User === "undefined" ? Object : _.User)
], BillingAddress.prototype, "user", void 0);
BillingAddress = _ts_decorate([
    (0, _core.Entity)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _.Address === "undefined" ? Object : _.Address
    ])
], BillingAddress);

//# sourceMappingURL=billing-address.entity.js.map