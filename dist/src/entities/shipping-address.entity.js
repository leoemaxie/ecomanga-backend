"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShippingAddress = void 0;
const openapi = require("@nestjs/swagger");
const core_1 = require("@mikro-orm/core");
const base_entity_1 = require("./base.entity");
const _1 = require(".");
let ShippingAddress = class ShippingAddress extends base_entity_1.Base {
    address;
    user;
    orders = new core_1.Collection(this);
    constructor(address, user) {
        super();
        this.address = address;
        this.user = user;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { address: { required: true, type: () => require("./address.entity").Address }, user: { required: true, type: () => require("./user.entity").User }, orders: { required: true, type: () => Object, default: new core_1.Collection(this) } };
    }
};
exports.ShippingAddress = ShippingAddress;
__decorate([
    (0, core_1.Embedded)(),
    __metadata("design:type", _1.Address)
], ShippingAddress.prototype, "address", void 0);
__decorate([
    (0, core_1.ManyToOne)({ hidden: true, deleteRule: 'set null' }),
    __metadata("design:type", _1.User)
], ShippingAddress.prototype, "user", void 0);
__decorate([
    (0, core_1.OneToMany)(() => _1.Order, (order) => order.shippingAddress),
    __metadata("design:type", Object)
], ShippingAddress.prototype, "orders", void 0);
exports.ShippingAddress = ShippingAddress = __decorate([
    (0, core_1.Entity)(),
    __metadata("design:paramtypes", [_1.Address, _1.User])
], ShippingAddress);
//# sourceMappingURL=shipping-address.entity.js.map