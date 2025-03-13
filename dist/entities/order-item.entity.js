"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "OrderItem", {
    enumerable: true,
    get: function() {
        return OrderItem;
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
let OrderItem = class OrderItem extends _baseentity.Base {
    constructor(partial){
        super();
        Object.assign(this, partial);
    }
};
_ts_decorate([
    (0, _core.ManyToOne)(),
    _ts_metadata("design:type", typeof _.Order === "undefined" ? Object : _.Order)
], OrderItem.prototype, "order", void 0);
_ts_decorate([
    (0, _core.ManyToOne)(),
    _ts_metadata("design:type", typeof _.Product === "undefined" ? Object : _.Product)
], OrderItem.prototype, "product", void 0);
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", Number)
], OrderItem.prototype, "quantity", void 0);
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", Number)
], OrderItem.prototype, "price", void 0);
OrderItem = _ts_decorate([
    (0, _core.Entity)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Partial === "undefined" ? Object : Partial
    ])
], OrderItem);

//# sourceMappingURL=order-item.entity.js.map