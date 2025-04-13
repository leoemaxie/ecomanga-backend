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
exports.OrderItem = void 0;
const openapi = require("@nestjs/swagger");
const core_1 = require("@mikro-orm/core");
const base_entity_1 = require("./base.entity");
const _1 = require(".");
let OrderItem = class OrderItem extends base_entity_1.Base {
    order;
    product;
    quantity;
    price;
    constructor(partial) {
        super();
        Object.assign(this, partial);
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { order: { required: true, type: () => require("./order.entity").Order }, product: { required: true, type: () => require("./product.entity").Product }, quantity: { required: true, type: () => Number }, price: { required: true, type: () => Number } };
    }
};
exports.OrderItem = OrderItem;
__decorate([
    (0, core_1.ManyToOne)(),
    __metadata("design:type", _1.Order)
], OrderItem.prototype, "order", void 0);
__decorate([
    (0, core_1.ManyToOne)(),
    __metadata("design:type", _1.Product)
], OrderItem.prototype, "product", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", Number)
], OrderItem.prototype, "quantity", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", Number)
], OrderItem.prototype, "price", void 0);
exports.OrderItem = OrderItem = __decorate([
    (0, core_1.Entity)(),
    __metadata("design:paramtypes", [Object])
], OrderItem);
//# sourceMappingURL=order-item.entity.js.map