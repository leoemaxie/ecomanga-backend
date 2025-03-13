"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AddPaymentMethodDto", {
    enumerable: true,
    get: function() {
        return AddPaymentMethodDto;
    }
});
const _classvalidator = require("class-validator");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
let AddPaymentMethodDto = class AddPaymentMethodDto {
};
_ts_decorate([
    (0, _classvalidator.IsCreditCard)(),
    _ts_metadata("design:type", String)
], AddPaymentMethodDto.prototype, "cardNumber", void 0);
_ts_decorate([
    (0, _classvalidator.IsDateString)(),
    _ts_metadata("design:type", String)
], AddPaymentMethodDto.prototype, "expirationDate", void 0);
_ts_decorate([
    (0, _classvalidator.Length)(3, 3),
    (0, _classvalidator.IsPositive)(),
    _ts_metadata("design:type", String)
], AddPaymentMethodDto.prototype, "cvv", void 0);

//# sourceMappingURL=add-payment-method.dto.js.map