"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    AddPaymentMethodDto: function() {
        return _addpaymentmethoddto.AddPaymentMethodDto;
    },
    CreatePaymentDto: function() {
        return _createpaymentdto.CreatePaymentDto;
    },
    GetPaymentMethodDto: function() {
        return _getpaymentmethoddto.GetPaymentMethodDto;
    },
    UpdatePaymentMethodDto: function() {
        return _updatepaymentmethoddto.UpdatePaymentMethodDto;
    }
});
const _addpaymentmethoddto = require("./methods/add-payment-method.dto");
const _getpaymentmethoddto = require("./methods/get-payment-method.dto");
const _updatepaymentmethoddto = require("./methods/update-payment-method.dto");
const _createpaymentdto = require("./payments/create-payment.dto");

//# sourceMappingURL=index.js.map