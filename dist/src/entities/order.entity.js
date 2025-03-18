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
exports.Order = void 0;
const openapi = require("@nestjs/swagger");
const core_1 = require("@mikro-orm/core");
const base_entity_1 = require("./base.entity");
const _1 = require(".");
const constants_1 = require("../common/constants");
let Order = class Order extends base_entity_1.Base {
    user;
    totalPrice;
    status = constants_1.OrderStatus.PENDING;
    paymentMethod;
    items = new core_1.Collection(this);
    shippingAddress;
    constructor(partial) {
        super();
        Object.assign(this, partial);
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { user: { required: true, type: () => require("./user.entity").User }, totalPrice: { required: true, type: () => Number }, status: { required: false, default: constants_1.OrderStatus.PENDING, enum: require("../common/constants/index").OrderStatus }, paymentMethod: { required: true, type: () => require("./payment-method.entity").PaymentMethod }, items: { required: true, type: () => Object, default: new core_1.Collection(this) }, shippingAddress: { required: true, type: () => require("./shipping-address.entity").ShippingAddress } };
    }
};
exports.Order = Order;
__decorate([
    (0, core_1.ManyToOne)({ serializer: (e) => e.userId }),
    __metadata("design:type", _1.User)
], Order.prototype, "user", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", Number)
], Order.prototype, "totalPrice", void 0);
__decorate([
    (0, core_1.Enum)(() => constants_1.OrderStatus),
    __metadata("design:type", String)
], Order.prototype, "status", void 0);
__decorate([
    (0, core_1.ManyToOne)({ serializer: (e) => e.serializedCardNumber }),
    __metadata("design:type", _1.PaymentMethod)
], Order.prototype, "paymentMethod", void 0);
__decorate([
    (0, core_1.OneToMany)(() => _1.OrderItem, (orderItem) => orderItem.order),
    __metadata("design:type", Object)
], Order.prototype, "items", void 0);
__decorate([
    (0, core_1.ManyToOne)({ serializer: (e) => e.address }),
    __metadata("design:type", _1.ShippingAddress)
], Order.prototype, "shippingAddress", void 0);
exports.Order = Order = __decorate([
    (0, core_1.Entity)(),
    __metadata("design:paramtypes", [Object])
], Order);
//# sourceMappingURL=order.entity.js.map