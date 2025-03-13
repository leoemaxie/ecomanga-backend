"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
const _testing = require("@nestjs/testing");
const _ordercontroller = require("./order.controller");
const _orderservice = require("./order.service");
describe('OrderController', ()=>{
    let controller;
    beforeEach(async ()=>{
        const module = await _testing.Test.createTestingModule({
            controllers: [
                _ordercontroller.OrderController
            ],
            providers: [
                _orderservice.OrderService
            ]
        }).compile();
        controller = module.get(_ordercontroller.OrderController);
    });
    it('should be defined', ()=>{
        expect(controller).toBeDefined();
    });
});

//# sourceMappingURL=order.controller.spec.js.map