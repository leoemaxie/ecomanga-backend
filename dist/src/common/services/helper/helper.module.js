"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var HelperModule_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.HelperModule = void 0;
const common_1 = require("@nestjs/common");
const helper_service_1 = require("./helper.service");
let HelperModule = HelperModule_1 = class HelperModule {
    static forRoot() {
        return {
            module: HelperModule_1,
            providers: [helper_service_1.HelperService],
            exports: [helper_service_1.HelperService],
            global: true,
        };
    }
};
exports.HelperModule = HelperModule;
exports.HelperModule = HelperModule = HelperModule_1 = __decorate([
    (0, common_1.Module)({
        exports: [helper_service_1.HelperService],
        providers: [helper_service_1.HelperService],
    })
], HelperModule);
//# sourceMappingURL=helper.module.js.map