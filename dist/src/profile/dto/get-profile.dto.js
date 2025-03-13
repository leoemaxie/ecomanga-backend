"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetProfileDto = void 0;
const openapi = require("@nestjs/swagger");
const dto_1 = require("../../user/dto");
class GetProfileDto extends dto_1.GetUserDto {
    userId;
    email;
    phoneNo;
    balance;
    isVerified;
    billingAddress;
    badgeCount;
    emailVerifiedAt;
    phoneNoVerifiedAt;
    challengeCount;
    followingCount;
    followerCount;
    updatedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { userId: { required: true, type: () => Number }, email: { required: true, type: () => String }, phoneNo: { required: true, type: () => String }, balance: { required: true, type: () => Number }, isVerified: { required: true, type: () => Boolean }, billingAddress: { required: true, type: () => require("../../entities/billing-address.entity").BillingAddress }, badgeCount: { required: true, type: () => Number }, emailVerifiedAt: { required: true, type: () => Date }, phoneNoVerifiedAt: { required: true, type: () => Date }, challengeCount: { required: true, type: () => Number }, followingCount: { required: true, type: () => Number }, followerCount: { required: true, type: () => Number }, updatedAt: { required: true, type: () => Date } };
    }
}
exports.GetProfileDto = GetProfileDto;
//# sourceMappingURL=get-profile.dto.js.map