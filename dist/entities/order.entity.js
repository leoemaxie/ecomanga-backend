"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "Order", {
    enumerable: true,
    get: function() {
        return Order;
    }
});
const _core = require("@mikro-orm/core");
const _baseentity = require("./base.entity");
const _ = require(".");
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
let Order = class Order extends _baseentity.Base {
    constructor(partial){
        super(), this.status = _constants.OrderStatus.PENDING, this.items = new _core.Collection(this);
        Object.assign(this, partial);
    }
};
_ts_decorate([
    (0, _core.ManyToOne)(),
    _ts_metadata("design:type", typeof _.User === "undefined" ? Object : _.User)
], Order.prototype, "user", void 0);
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", Number)
], Order.prototype, "totalPrice", void 0);
_ts_decorate([
    (0, _core.Enum)(()=>_constants.OrderStatus),
    _ts_metadata("design:type", typeof _constants.OrderStatus === "undefined" ? Object : _constants.OrderStatus)
], Order.prototype, "status", void 0);
_ts_decorate([
    (0, _core.ManyToOne)(),
    _ts_metadata("design:type", typeof _.PaymentMethod === "undefined" ? Object : _.PaymentMethod)
], Order.prototype, "paymentMethod", void 0);
_ts_decorate([
    (0, _core.OneToMany)(()=>_.OrderItem, (orderItem)=>orderItem.order)
], Order.prototype, "items", void 0);
_ts_decorate([
    (0, _core.ManyToOne)(()=>_.ShippingAddress),
    _ts_metadata("design:type", typeof _.ShippingAddress === "undefined" ? Object : _.ShippingAddress)
], Order.prototype, "shippingAddress", void 0);
Order = _ts_decorate([
    (0, _core.Entity)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Partial === "undefined" ? Object : Partial
    ])
], Order);

//# sourceMappingURL=order.entity.js.map