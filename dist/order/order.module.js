"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "OrderModule", {
    enumerable: true,
    get: function() {
        return OrderModule;
    }
});
const _common = require("@nestjs/common");
const _orderservice = require("./order.service");
const _ordercontroller = require("./order.controller");
const _services = require("../common/services");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
let OrderModule = class OrderModule {
};
OrderModule = _ts_decorate([
    (0, _common.Module)({
        controllers: [
            _ordercontroller.OrderController
        ],
        providers: [
            _orderservice.OrderService,
            _services.HelperService
        ]
    })
], OrderModule);

//# sourceMappingURL=order.module.js.map