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
exports.Payment = void 0;
const openapi = require("@nestjs/swagger");
const core_1 = require("@mikro-orm/core");
const base_entity_1 = require("./base.entity");
const _1 = require(".");
let Payment = class Payment extends base_entity_1.Base {
    amount;
    currency;
    user;
    paymentMethod;
    constructor(partial) {
        super();
        Object.assign(this, partial);
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { amount: { required: true, type: () => Number }, currency: { required: true, type: () => String }, user: { required: true, type: () => require("./user.entity").User }, paymentMethod: { required: true, type: () => require("./payment-method.entity").PaymentMethod } };
    }
};
exports.Payment = Payment;
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", Number)
], Payment.prototype, "amount", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", String)
], Payment.prototype, "currency", void 0);
__decorate([
    (0, core_1.ManyToOne)({ hidden: true }),
    __metadata("design:type", _1.User)
], Payment.prototype, "user", void 0);
__decorate([
    (0, core_1.ManyToOne)({ serializer: (e) => e.serializedCardNumber }),
    __metadata("design:type", _1.PaymentMethod)
], Payment.prototype, "paymentMethod", void 0);
exports.Payment = Payment = __decorate([
    (0, core_1.Entity)(),
    __metadata("design:paramtypes", [Object])
], Payment);
//# sourceMappingURL=payment.entity.js.map