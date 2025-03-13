"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
const _testing = require("@nestjs/testing");
const _notificationcontroller = require("./notification.controller");
const _notificationservice = require("./notification.service");
describe('NotificationController', ()=>{
    let controller;
    beforeEach(async ()=>{
        const module = await _testing.Test.createTestingModule({
            controllers: [
                _notificationcontroller.NotificationController
            ],
            providers: [
                _notificationservice.NotificationService
            ]
        }).compile();
        controller = module.get(_notificationcontroller.NotificationController);
    });
    it('should be defined', ()=>{
        expect(controller).toBeDefined();
    });
});

//# sourceMappingURL=notification.controller.spec.js.map