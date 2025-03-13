"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AuthController", {
    enumerable: true,
    get: function() {
        return AuthController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _authservice = require("./auth.service");
const _jwtauthguard = require("./guards/jwt-auth.guard");
const _googleauthguard = require("./guards/google-auth.guard");
const _facebookauthguard = require("./guards/facebook-auth.guard");
const _localauthguard = require("./guards/local-auth.guard");
const _decorators = require("../common/decorators");
const _createuserdto = require("../user/dto/create-user.dto");
const _userservice = require("../user/user.service");
const _dto = require("../common/dto");
const _dto1 = require("./dto");
const _dto2 = require("../profile/dto");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
function _ts_param(paramIndex, decorator) {
    return function(target, key) {
        decorator(target, key, paramIndex);
    };
}
let AuthController = class AuthController {
    googleAuth(req) {}
    googleAuthRedirect(req) {
        return this.authService.googleLogin(req);
    }
    facebookAuth(req) {}
    login(loginDto) {
        return this.authService.login(loginDto);
    }
    logout(logoutDto) {
        return this.authService.logout(logoutDto);
    }
    register(createUserDto) {
        return this.userService.create(createUserDto);
    }
    refresh(refreshDto) {
        return this.authService.refresh(refreshDto.refreshToken);
    }
    verifyEmail(dto) {
        return this.authService.verifyEmail(dto);
    }
    resendEmail(dto) {
        return this.authService.requestEmailVerification(dto.email);
    }
    forgotPassword(dto) {
        return this.authService.forgotPassword(dto);
    }
    resetPassword(dto) {
        return this.authService.resetPassword(dto);
    }
    constructor(authService, userService){
        this.authService = authService;
        this.userService = userService;
    }
};
_ts_decorate([
    (0, _common.Get)('google'),
    (0, _common.UseGuards)(_jwtauthguard.JwtAuthGuard),
    (0, _swagger.ApiOperation)({
        summary: 'Initiate login via google oauth 2.0'
    }),
    _ts_param(0, (0, _common.Req)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        void 0
    ]),
    _ts_metadata("design:returntype", void 0)
], AuthController.prototype, "googleAuth", null);
_ts_decorate([
    (0, _common.Get)('google/redirect'),
    (0, _common.UseGuards)(_googleauthguard.GoogleOAuthGuard),
    _ts_param(0, (0, _common.Req)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        void 0
    ]),
    _ts_metadata("design:returntype", void 0)
], AuthController.prototype, "googleAuthRedirect", null);
_ts_decorate([
    (0, _common.Get)('facebook'),
    (0, _common.UseGuards)(_facebookauthguard.FacebookAuthGuard),
    (0, _swagger.ApiOperation)({
        summary: 'Initiate login via facebook oauth 2.0'
    }),
    _ts_param(0, (0, _common.Req)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        void 0
    ]),
    _ts_metadata("design:returntype", void 0)
], AuthController.prototype, "facebookAuth", null);
_ts_decorate([
    (0, _common.Post)('login'),
    (0, _common.UseGuards)(_localauthguard.LocalAuthGuard),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _swagger.ApiOperation)({
        summary: 'Login via email and password'
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto1.LoginDto === "undefined" ? Object : _dto1.LoginDto
    ]),
    _ts_metadata("design:returntype", void 0)
], AuthController.prototype, "login", null);
_ts_decorate([
    (0, _common.Post)('logout'),
    (0, _decorators.NoContent)({
        summary: 'Logout',
        description: 'User logged out successfully'
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto1.LogoutDto === "undefined" ? Object : _dto1.LogoutDto
    ]),
    _ts_metadata("design:returntype", void 0)
], AuthController.prototype, "logout", null);
_ts_decorate([
    (0, _common.Post)('register'),
    (0, _swagger.ApiOperation)({
        summary: 'Registers a new user'
    }),
    (0, _swagger.ApiConflictResponse)({
        description: 'Email or username already taken',
        type: _dto.Conflict
    }),
    (0, _decorators.ApiDataResponse)(_dto2.GetProfileDto, {
        status: _common.HttpStatus.CREATED
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _createuserdto.CreateUserDto === "undefined" ? Object : _createuserdto.CreateUserDto
    ]),
    _ts_metadata("design:returntype", void 0)
], AuthController.prototype, "register", null);
_ts_decorate([
    (0, _common.Post)('refresh'),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _swagger.ApiOperation)({
        summary: 'Refresh access token'
    }),
    (0, _swagger.ApiOkResponse)({
        description: 'Success',
        type: _dto1.RefreshResponseDto
    }),
    (0, _decorators.ApiException)(false),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto1.RefreshDto === "undefined" ? Object : _dto1.RefreshDto
    ]),
    _ts_metadata("design:returntype", void 0)
], AuthController.prototype, "refresh", null);
_ts_decorate([
    (0, _common.Post)('email/verify'),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _swagger.ApiOperation)({
        summary: 'Verify email'
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto1.VerifyEmailDto === "undefined" ? Object : _dto1.VerifyEmailDto
    ]),
    _ts_metadata("design:returntype", void 0)
], AuthController.prototype, "verifyEmail", null);
_ts_decorate([
    (0, _common.Post)('email/resend'),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _swagger.ApiOperation)({
        summary: 'Resend verification email'
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto1.ResendEmailDto === "undefined" ? Object : _dto1.ResendEmailDto
    ]),
    _ts_metadata("design:returntype", void 0)
], AuthController.prototype, "resendEmail", null);
_ts_decorate([
    (0, _common.Post)('password/forgot'),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _swagger.ApiOperation)({
        summary: 'Forgot password'
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto1.ForgotPasswordDto === "undefined" ? Object : _dto1.ForgotPasswordDto
    ]),
    _ts_metadata("design:returntype", void 0)
], AuthController.prototype, "forgotPassword", null);
_ts_decorate([
    (0, _common.Post)('password/reset'),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _swagger.ApiOperation)({
        summary: 'Reset password'
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto1.ResetPasswordDto === "undefined" ? Object : _dto1.ResetPasswordDto
    ]),
    _ts_metadata("design:returntype", void 0)
], AuthController.prototype, "resetPassword", null);
AuthController = _ts_decorate([
    (0, _common.Controller)('auth'),
    (0, _decorators.Public)(),
    (0, _decorators.ApiException)(true),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _authservice.AuthService === "undefined" ? Object : _authservice.AuthService,
        typeof _userservice.UserService === "undefined" ? Object : _userservice.UserService
    ])
], AuthController);

//# sourceMappingURL=auth.controller.js.map