"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
const _testing = require("@nestjs/testing");
const _leaderboardcontroller = require("./leaderboard.controller");
const _leaderboardservice = require("./leaderboard.service");
describe('LeaderboardController', ()=>{
    let controller;
    beforeEach(async ()=>{
        const module = await _testing.Test.createTestingModule({
            controllers: [
                _leaderboardcontroller.LeaderboardController
            ],
            providers: [
                _leaderboardservice.LeaderboardService
            ]
        }).compile();
        controller = module.get(_leaderboardcontroller.LeaderboardController);
    });
    it('should be defined', ()=>{
        expect(controller).toBeDefined();
    });
});

//# sourceMappingURL=leaderboard.controller.spec.js.map