"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
const _testing = require("@nestjs/testing");
const _leaderboardservice = require("./leaderboard.service");
describe('LeaderboardService', ()=>{
    let service;
    beforeEach(async ()=>{
        const module = await _testing.Test.createTestingModule({
            providers: [
                _leaderboardservice.LeaderboardService
            ]
        }).compile();
        service = module.get(_leaderboardservice.LeaderboardService);
    });
    it('should be defined', ()=>{
        expect(service).toBeDefined();
    });
});

//# sourceMappingURL=leaderboard.service.spec.js.map