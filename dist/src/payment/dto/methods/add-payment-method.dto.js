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
exports.AddPaymentMethodDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class AddPaymentMethodDto {
    cardNumber;
    cardHolder;
    expirationDate;
    cvv;
    static _OPENAPI_METADATA_FACTORY() {
        return { cardNumber: { required: true, type: () => String, format: "credit-card" }, cardHolder: { required: true, type: () => String }, expirationDate: { required: true, type: () => String }, cvv: { required: true, type: () => String, minimum: 1, minLength: 3, maxLength: 3 } };
    }
}
exports.AddPaymentMethodDto = AddPaymentMethodDto;
__decorate([
    (0, class_validator_1.IsCreditCard)(),
    __metadata("design:type", String)
], AddPaymentMethodDto.prototype, "cardNumber", void 0);
__decorate([
    (0, class_validator_1.IsAlpha)(),
    __metadata("design:type", String)
], AddPaymentMethodDto.prototype, "cardHolder", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], AddPaymentMethodDto.prototype, "expirationDate", void 0);
__decorate([
    (0, class_validator_1.Length)(3, 3),
    (0, class_validator_1.IsPositive)(),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", String)
], AddPaymentMethodDto.prototype, "cvv", void 0);
//# sourceMappingURL=add-payment-method.dto.js.map