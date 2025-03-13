"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
const _testing = require("@nestjs/testing");
const _productcontroller = require("./product.controller");
const _productservice = require("./product.service");
describe('ProductController', ()=>{
    let controller;
    beforeEach(async ()=>{
        const module = await _testing.Test.createTestingModule({
            controllers: [
                _productcontroller.ProductController
            ],
            providers: [
                _productservice.ProductService
            ]
        }).compile();
        controller = module.get(_productcontroller.ProductController);
    });
    it('should be defined', ()=>{
        expect(controller).toBeDefined();
    });
});

//# sourceMappingURL=product.controller.spec.js.map