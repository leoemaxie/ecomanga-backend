"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
const _testing = require("@nestjs/testing");
const _notificationservice = require("./notification.service");
describe('NotificationService', ()=>{
    let service;
    beforeEach(async ()=>{
        const module = await _testing.Test.createTestingModule({
            providers: [
                _notificationservice.NotificationService
            ]
        }).compile();
        service = module.get(_notificationservice.NotificationService);
    });
    it('should be defined', ()=>{
        expect(service).toBeDefined();
    });
});

//# sourceMappingURL=notification.service.spec.js.map