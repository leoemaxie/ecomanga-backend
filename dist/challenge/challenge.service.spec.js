"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
const _testing = require("@nestjs/testing");
const _challengeservice = require("./challenge.service");
describe('ChallengeService', ()=>{
    let service;
    beforeEach(async ()=>{
        const module = await _testing.Test.createTestingModule({
            providers: [
                _challengeservice.ChallengeService
            ]
        }).compile();
        service = module.get(_challengeservice.ChallengeService);
    });
    it('should be defined', ()=>{
        expect(service).toBeDefined();
    });
});

//# sourceMappingURL=challenge.service.spec.js.map