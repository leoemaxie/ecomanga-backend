"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoginResponseDto = exports.LoginDto = void 0;
const openapi = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class LoginDto {
    email;
    password;
    deviceId;
    static _OPENAPI_METADATA_FACTORY() {
        return { email: { required: true, type: () => String, format: "email" }, password: { required: true, type: () => String }, deviceId: { required: false, type: () => Number, description: "The device ID to be used to identify the device.\nThis is optional.\nIf not provided, the device ID will be generated." } };
    }
}
exports.LoginDto = LoginDto;
__decorate([
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], LoginDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsStrongPassword)(),
    __metadata("design:type", String)
], LoginDto.prototype, "password", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], LoginDto.prototype, "deviceId", void 0);
class LoginResponseDto {
    userId;
    accessToken;
    refreshToken;
    static _OPENAPI_METADATA_FACTORY() {
        return { userId: { required: true, type: () => String, description: "The user ID." }, accessToken: { required: true, type: () => String, description: "The access token to be used in the Authorization header for protected routes.\nExpires in 60 minutes." }, refreshToken: { required: true, type: () => String, description: "The refresh token to be used to get a new access token.\nExpires in 7 days." } };
    }
}
exports.LoginResponseDto = LoginResponseDto;
//# sourceMappingURL=login.dto.js.map