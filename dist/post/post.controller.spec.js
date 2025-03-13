"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
const _testing = require("@nestjs/testing");
const _postcontroller = require("./post.controller");
const _postservice = require("./post.service");
describe('PostController', ()=>{
    let controller;
    beforeEach(async ()=>{
        const module = await _testing.Test.createTestingModule({
            controllers: [
                _postcontroller.PostController
            ],
            providers: [
                _postservice.PostService
            ]
        }).compile();
        controller = module.get(_postcontroller.PostController);
    });
    it('should be defined', ()=>{
        expect(controller).toBeDefined();
    });
});

//# sourceMappingURL=post.controller.spec.js.map