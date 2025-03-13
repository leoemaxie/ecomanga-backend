"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
const _testing = require("@nestjs/testing");
const _paymentservice = require("./payment.service");
describe('PaymentService', ()=>{
    let service;
    beforeEach(async ()=>{
        const module = await _testing.Test.createTestingModule({
            providers: [
                _paymentservice.PaymentService
            ]
        }).compile();
        service = module.get(_paymentservice.PaymentService);
    });
    it('should be defined', ()=>{
        expect(service).toBeDefined();
    });
});

//# sourceMappingURL=payment.service.spec.js.map