"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
const _testing = require("@nestjs/testing");
const _profileservice = require("./profile.service");
describe('ProfileService', ()=>{
    let service;
    beforeEach(async ()=>{
        const module = await _testing.Test.createTestingModule({
            providers: [
                _profileservice.ProfileService
            ]
        }).compile();
        service = module.get(_profileservice.ProfileService);
    });
    it('should be defined', ()=>{
        expect(service).toBeDefined();
    });
});

//# sourceMappingURL=profile.service.spec.js.map