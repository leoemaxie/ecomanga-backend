"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
const _testing = require("@nestjs/testing");
const _activityservice = require("./activity.service");
describe('ActivityService', ()=>{
    let service;
    beforeEach(async ()=>{
        const module = await _testing.Test.createTestingModule({
            providers: [
                _activityservice.ActivityService
            ]
        }).compile();
        service = module.get(_activityservice.ActivityService);
    });
    it('should be defined', ()=>{
        expect(service).toBeDefined();
    });
});

//# sourceMappingURL=activity.service.spec.js.map