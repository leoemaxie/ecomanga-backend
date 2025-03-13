"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "HelperModule", {
    enumerable: true,
    get: function() {
        return HelperModule;
    }
});
const _common = require("@nestjs/common");
const _helperservice = require("./helper.service");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
let HelperModule = class HelperModule {
    static forRoot() {
        return {
            module: HelperModule,
            providers: [
                _helperservice.HelperService
            ],
            exports: [
                _helperservice.HelperService
            ],
            global: true
        };
    }
};
HelperModule = _ts_decorate([
    (0, _common.Module)({
        exports: [
            _helperservice.HelperService
        ],
        providers: [
            _helperservice.HelperService
        ]
    })
], HelperModule);

//# sourceMappingURL=helper.module.js.map