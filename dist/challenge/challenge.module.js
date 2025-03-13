"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ChallengeModule", {
    enumerable: true,
    get: function() {
        return ChallengeModule;
    }
});
const _common = require("@nestjs/common");
const _challengeservice = require("./challenge.service");
const _challengecontroller = require("./challenge.controller");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
let ChallengeModule = class ChallengeModule {
};
ChallengeModule = _ts_decorate([
    (0, _common.Module)({
        controllers: [
            _challengecontroller.ChallengeController
        ],
        providers: [
            _challengeservice.ChallengeService
        ]
    })
], ChallengeModule);

//# sourceMappingURL=challenge.module.js.map