"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
const _testing = require("@nestjs/testing");
const _badgeservice = require("./badge.service");
describe('BadgeService', ()=>{
    let service;
    beforeEach(async ()=>{
        const module = await _testing.Test.createTestingModule({
            providers: [
                _badgeservice.BadgeService
            ]
        }).compile();
        service = module.get(_badgeservice.BadgeService);
    });
    it('should be defined', ()=>{
        expect(service).toBeDefined();
    });
});

//# sourceMappingURL=badge.service.spec.js.map