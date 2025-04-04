"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetSocialAccountDto = void 0;
const openapi = require("@nestjs/swagger");
class GetSocialAccountDto {
    providerId;
    provider;
    static _OPENAPI_METADATA_FACTORY() {
        return { providerId: { required: true, type: () => String }, provider: { required: true, type: () => String } };
    }
}
exports.GetSocialAccountDto = GetSocialAccountDto;
//# sourceMappingURL=get-social-account.dto.js.map