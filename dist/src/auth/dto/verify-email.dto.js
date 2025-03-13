"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResendEmailDto = exports.VerifyEmailDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const password_dto_1 = require("./password.dto");
class VerifyEmailDto extends (0, swagger_1.PickType)(password_dto_1.ResetPasswordDto, [
    'email',
    'otp',
]) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.VerifyEmailDto = VerifyEmailDto;
class ResendEmailDto extends (0, swagger_1.PickType)(VerifyEmailDto, ['email']) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.ResendEmailDto = ResendEmailDto;
//# sourceMappingURL=verify-email.dto.js.map