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
    ResendEmailDto: function() {
        return ResendEmailDto;
    },
    VerifyEmailDto: function() {
        return VerifyEmailDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _passworddto = require("./password.dto");
let VerifyEmailDto = class VerifyEmailDto extends (0, _swagger.PickType)(_passworddto.ResetPasswordDto, [
    'email',
    'otp'
]) {
};
let ResendEmailDto = class ResendEmailDto extends (0, _swagger.PickType)(VerifyEmailDto, [
    'email'
]) {
};

//# sourceMappingURL=verify-email.dto.js.map