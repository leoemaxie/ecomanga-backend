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
    emailVerifiedAt;
    phoneNoVerifiedAt;
    challengeCount;
    followingCount;
    followerCount;
    badgeCount;
    createdAt;
    updatedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { userId: { required: true, type: () => String }, email: { required: true, type: () => String }, phoneNo: { required: true, type: () => String }, balance: { required: true, type: () => Number }, isVerified: { required: true, type: () => Boolean }, emailVerifiedAt: { required: true, type: () => Date }, phoneNoVerifiedAt: { required: true, type: () => Date }, challengeCount: { required: true, type: () => Number }, followingCount: { required: true, type: () => Number }, followerCount: { required: true, type: () => Number }, badgeCount: { required: true, type: () => Number }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date } };
    }
}
exports.GetProfileDto = GetProfileDto;
//# sourceMappingURL=get-profile.dto.js.map