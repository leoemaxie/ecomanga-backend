"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
const _testing = require("@nestjs/testing");
const _communitycontroller = require("./community.controller");
const _communityservice = require("./community.service");
describe('CommunityController', ()=>{
    let controller;
    beforeEach(async ()=>{
        const module = await _testing.Test.createTestingModule({
            controllers: [
                _communitycontroller.CommunityController
            ],
            providers: [
                _communityservice.CommunityService
            ]
        }).compile();
        controller = module.get(_communitycontroller.CommunityController);
    });
    it('should be defined', ()=>{
        expect(controller).toBeDefined();
    });
});

//# sourceMappingURL=community.controller.spec.js.map