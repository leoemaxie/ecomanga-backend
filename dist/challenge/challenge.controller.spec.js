"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
const _testing = require("@nestjs/testing");
const _challengecontroller = require("./challenge.controller");
const _challengeservice = require("./challenge.service");
describe('ChallengeController', ()=>{
    let controller;
    beforeEach(async ()=>{
        const module = await _testing.Test.createTestingModule({
            controllers: [
                _challengecontroller.ChallengeController
            ],
            providers: [
                _challengeservice.ChallengeService
            ]
        }).compile();
        controller = module.get(_challengecontroller.ChallengeController);
    });
    it('should be defined', ()=>{
        expect(controller).toBeDefined();
    });
});

//# sourceMappingURL=challenge.controller.spec.js.map