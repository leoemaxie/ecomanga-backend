"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "Payment", {
    enumerable: true,
    get: function() {
        return Payment;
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
let Payment = class Payment extends _baseentity.Base {
    constructor(partial){
        super();
        Object.assign(this, partial);
    }
};
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", Number)
], Payment.prototype, "amount", void 0);
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", String)
], Payment.prototype, "currency", void 0);
_ts_decorate([
    (0, _core.ManyToOne)(),
    _ts_metadata("design:type", typeof _.User === "undefined" ? Object : _.User)
], Payment.prototype, "user", void 0);
_ts_decorate([
    (0, _core.ManyToOne)(),
    _ts_metadata("design:type", typeof _.PaymentMethod === "undefined" ? Object : _.PaymentMethod)
], Payment.prototype, "paymentMethod", void 0);
Payment = _ts_decorate([
    (0, _core.Entity)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Partial === "undefined" ? Object : Partial
    ])
], Payment);

//# sourceMappingURL=payment.entity.js.map