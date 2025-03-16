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
exports.PaymentMethod = void 0;
const openapi = require("@nestjs/swagger");
const core_1 = require("@mikro-orm/core");
const base_entity_1 = require("./base.entity");
const user_entity_1 = require("./user.entity");
let PaymentMethod = class PaymentMethod extends base_entity_1.Base {
    cardName;
    cardNumber;
    expirationDate;
    cvv;
    user;
    constructor(user, cardNumber, expirationDate, cvv) {
        super();
        this.user = user;
        this.cardNumber = cardNumber;
        this.expirationDate = expirationDate;
        this.cvv = cvv;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { cardName: { required: true, type: () => String }, cardNumber: { required: true, type: () => String }, expirationDate: { required: true, type: () => String }, cvv: { required: true, type: () => String }, user: { required: true, type: () => require("./user.entity").User } };
    }
};
exports.PaymentMethod = PaymentMethod;
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", String)
], PaymentMethod.prototype, "cardName", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", String)
], PaymentMethod.prototype, "cardNumber", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", String)
], PaymentMethod.prototype, "expirationDate", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", String)
], PaymentMethod.prototype, "cvv", void 0);
__decorate([
    (0, core_1.ManyToOne)({ hidden: true }),
    __metadata("design:type", user_entity_1.User)
], PaymentMethod.prototype, "user", void 0);
exports.PaymentMethod = PaymentMethod = __decorate([
    (0, core_1.Entity)(),
    __metadata("design:paramtypes", [user_entity_1.User, String, String, String])
], PaymentMethod);
//# sourceMappingURL=payment-method.entity.js.map