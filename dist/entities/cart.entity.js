"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "Cart", {
    enumerable: true,
    get: function() {
        return Cart;
    }
});
const _core = require("@mikro-orm/core");
const _baseentity = require("./base.entity");
const _userentity = require("./user.entity");
const _productentity = require("./product.entity");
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
let Cart = class Cart extends _baseentity.Base {
    total() {
        return this.products.getItems().reduce((acc, product)=>{
            return acc + product.price;
        }, 0);
    }
    constructor(partial){
        super(), this.products = new _core.Collection(this);
        this.totalPrice = this.total();
        Object.assign(this, partial);
    }
};
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", Number)
], Cart.prototype, "quantity", void 0);
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", Number)
], Cart.prototype, "totalPrice", void 0);
_ts_decorate([
    (0, _core.Enum)(),
    _ts_metadata("design:type", typeof _constants.CartStatus === "undefined" ? Object : _constants.CartStatus)
], Cart.prototype, "status", void 0);
_ts_decorate([
    (0, _core.OneToOne)(),
    _ts_metadata("design:type", typeof _userentity.User === "undefined" ? Object : _userentity.User)
], Cart.prototype, "user", void 0);
_ts_decorate([
    (0, _core.ManyToMany)(()=>_productentity.Product, (product)=>product.carts, {
        owner: true
    })
], Cart.prototype, "products", void 0);
Cart = _ts_decorate([
    (0, _core.Entity)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Partial === "undefined" ? Object : Partial
    ])
], Cart);

//# sourceMappingURL=cart.entity.js.map