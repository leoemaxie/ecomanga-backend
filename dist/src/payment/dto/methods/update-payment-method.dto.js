"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdatePaymentMethodDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const add_payment_method_dto_1 = require("./add-payment-method.dto");
class UpdatePaymentMethodDto extends (0, swagger_1.PartialType)(add_payment_method_dto_1.AddPaymentMethodDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdatePaymentMethodDto = UpdatePaymentMethodDto;
//# sourceMappingURL=update-payment-method.dto.js.map