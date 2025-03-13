"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
const _testing = require("@nestjs/testing");
const _activitycontroller = require("./activity.controller");
const _activityservice = require("./activity.service");
describe('ActivityController', ()=>{
    let controller;
    beforeEach(async ()=>{
        const module = await _testing.Test.createTestingModule({
            controllers: [
                _activitycontroller.ActivityController
            ],
            providers: [
                _activityservice.ActivityService
            ]
        }).compile();
        controller = module.get(_activitycontroller.ActivityController);
    });
    it('should be defined', ()=>{
        expect(controller).toBeDefined();
    });
});

//# sourceMappingURL=activity.controller.spec.js.map