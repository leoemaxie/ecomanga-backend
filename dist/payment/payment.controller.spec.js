"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
const _testing = require("@nestjs/testing");
const _paymentcontroller = require("./payment.controller");
describe('PaymentController', ()=>{
    let controller;
    beforeEach(async ()=>{
        const module = await _testing.Test.createTestingModule({
            controllers: [
                _paymentcontroller.PaymentController
            ]
        }).compile();
        controller = module.get(_paymentcontroller.PaymentController);
    });
    it('should be defined', ()=>{
        expect(controller).toBeDefined();
    });
});

//# sourceMappingURL=payment.controller.spec.js.map