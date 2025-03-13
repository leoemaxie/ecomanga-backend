"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    ForgotPasswordDto: function() {
        return ForgotPasswordDto;
    },
    ForgotPasswordResponseDto: function() {
        return ForgotPasswordResponseDto;
    },
    ResetPasswordDto: function() {
        return ResetPasswordDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classvalidator = require("class-validator");
const _dto = require("../../user/dto");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
let ResetPasswordDto = class ResetPasswordDto extends (0, _swagger.PickType)(_dto.CreateUserDto, [
    'email',
    'password'
]) {
};
_ts_decorate([
    (0, _classvalidator.Matches)(/^[0-9]{6}$/, {
        message: 'Invalid OTP'
    }),
    _ts_metadata("design:type", String)
], ResetPasswordDto.prototype, "otp", void 0);
let ForgotPasswordDto = class ForgotPasswordDto extends (0, _swagger.PickType)(_dto.CreateUserDto, [
    'email'
]) {
};
let ForgotPasswordResponseDto = class ForgotPasswordResponseDto {
};

//# sourceMappingURL=password.dto.js.map