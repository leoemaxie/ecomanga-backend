"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetPaymentDto = void 0;
const openapi = require("@nestjs/swagger");
const create_payment_dto_1 = require("./create-payment.dto");
class GetPaymentDto extends create_payment_dto_1.CreatePaymentDto {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.GetPaymentDto = GetPaymentDto;
//# sourceMappingURL=get-payment.dto.js.map