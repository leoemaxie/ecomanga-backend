"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
const _testing = require("@nestjs/testing");
const _communityservice = require("./community.service");
describe('CommunityService', ()=>{
    let service;
    beforeEach(async ()=>{
        const module = await _testing.Test.createTestingModule({
            providers: [
                _communityservice.CommunityService
            ]
        }).compile();
        service = module.get(_communityservice.CommunityService);
    });
    it('should be defined', ()=>{
        expect(service).toBeDefined();
    });
});

//# sourceMappingURL=community.service.spec.js.map