"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "BadgeModule", {
    enumerable: true,
    get: function() {
        return BadgeModule;
    }
});
const _common = require("@nestjs/common");
const _badgeservice = require("./badge.service");
const _badgecontroller = require("./badge.controller");
const _services = require("../common/services");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
let BadgeModule = class BadgeModule {
};
BadgeModule = _ts_decorate([
    (0, _common.Module)({
        controllers: [
            _badgecontroller.BadgeController
        ],
        providers: [
            _badgeservice.BadgeService,
            _services.HelperService
        ]
    })
], BadgeModule);

//# sourceMappingURL=badge.module.js.map