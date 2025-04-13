"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetPaymentMethodDto = void 0;
const openapi = require("@nestjs/swagger");
class GetPaymentMethodDto {
    id;
    cardName;
    cardNumber;
    expirationDate;
    createdAt;
    updatedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Number }, cardName: { required: true, type: () => String }, cardNumber: { required: true, type: () => String }, expirationDate: { required: true, type: () => String }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date } };
    }
}
exports.GetPaymentMethodDto = GetPaymentMethodDto;
//# sourceMappingURL=get-payment-method.dto.js.map