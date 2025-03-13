"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
const _testing = require("@nestjs/testing");
const _badgecontroller = require("./badge.controller");
const _badgeservice = require("./badge.service");
describe('BadgeController', ()=>{
    let controller;
    beforeEach(async ()=>{
        const module = await _testing.Test.createTestingModule({
            controllers: [
                _badgecontroller.BadgeController
            ],
            providers: [
                _badgeservice.BadgeService
            ]
        }).compile();
        controller = module.get(_badgecontroller.BadgeController);
    });
    it('should be defined', ()=>{
        expect(controller).toBeDefined();
    });
});

//# sourceMappingURL=badge.controller.spec.js.map