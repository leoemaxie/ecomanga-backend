"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AuthService", {
    enumerable: true,
    get: function() {
        return AuthService;
    }
});
const _common = require("@nestjs/common");
const _jwt = require("@nestjs/jwt");
const _eventemitter = require("@nestjs/event-emitter");
const _config = require("@nestjs/config");
const _cachemanager = require("@nestjs/cache-manager");
const _cachemanager1 = require("cache-manager");
const _postgresql = require("@mikro-orm/postgresql");
const _argon2 = /*#__PURE__*/ _interop_require_wildcard(require("argon2"));
const _userservice = require("../user/user.service");
const _constants = require("../common/constants");
const _events = require("../common/events");
const _entities = require("../entities");
function _getRequireWildcardCache(nodeInterop) {
    if (typeof WeakMap !== "function") return null;
    var cacheBabelInterop = new WeakMap();
    var cacheNodeInterop = new WeakMap();
    return (_getRequireWildcardCache = function(nodeInterop) {
        return nodeInterop ? cacheNodeInterop : cacheBabelInterop;
    })(nodeInterop);
}
function _interop_require_wildcard(obj, nodeInterop) {
    if (!nodeInterop && obj && obj.__esModule) {
        return obj;
    }
    if (obj === null || typeof obj !== "object" && typeof obj !== "function") {
        return {
            default: obj
        };
    }
    var cache = _getRequireWildcardCache(nodeInterop);
    if (cache && cache.has(obj)) {
        return cache.get(obj);
    }
    var newObj = {
        __proto__: null
    };
    var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for(var key in obj){
        if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) {
            var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;
            if (desc && (desc.get || desc.set)) {
                Object.defineProperty(newObj, key, desc);
            } else {
                newObj[key] = obj[key];
            }
        }
    }
    newObj.default = obj;
    if (cache) {
        cache.set(obj, newObj);
    }
    return newObj;
}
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
let AuthService = class AuthService {
    async getUserByEmail(email) {
        const user = await this.userService.findByEmail(email);
        if (!user) throw new _common.NotFoundException('User not found');
        return user;
    }
    async generateTokens(user, deviceId) {
        const payload = {
            sub: user.userId,
            role: user.role,
            device: deviceId
        };
        const accessToken = this.jwtService.sign(payload, {
            secret: this.configService.get('JWT_SECRET'),
            expiresIn: this.configService.get('JWT_EXPIRATION_TIME') ?? '60m'
        });
        const refreshToken = this.jwtService.sign(payload, {
            secret: this.configService.get('JWT_REFRESH_SECRET'),
            expiresIn: this.configService.get('JWT_REFRESH_EXPIRATION_TIME') ?? '7d'
        });
        return {
            accessToken,
            refreshToken
        };
    }
    async validateUser(email, password) {
        const user = await this.getUserByEmail(email);
        if (!await user.verifyPassword(password)) {
            throw new _common.UnauthorizedException('Invalid email address or password');
        }
        if (user.isBlockedUntil && user.isBlockedUntil > new Date()) {
            throw new _common.UnauthorizedException('User is blocked');
        }
        return user;
    }
    async login(loginDto) {
        const user = await this.validateUser(loginDto.email, loginDto.password);
        await this.userService.login(user, loginDto.deviceId);
        const tokens = await this.generateTokens(user, loginDto.deviceId);
        this.eventEmitter.emitAsync(_constants.Account.LOGGEDIN, new _events.UserLoggedInEvent(user));
        this.eventEmitter.emitAsync('login.success', tokens);
        await this.cacheManager.set(user.userId, _argon2.hash(tokens.refreshToken), 60 * 60 * 24 * 7);
        return {
            userId: user.userId,
            ...tokens
        };
    }
    async logout(logoutDto) {
        this.eventEmitter.emitAsync(_constants.Account.LOGGED_OUT, new _events.AccountLoggedOutEvent(logoutDto.id, logoutDto.token));
    }
    async refresh(refreshToken) {
        try {
            const { sub, role } = this.jwtService.verify(refreshToken, {
                secret: this.configService.get('JWT_REFRESH_SECRET')
            });
            await this.verifyRefreshToken(refreshToken, sub);
            const expiresIn = this.configService.get('JWT_EXPIRATION_TIME') ?? 3600;
            const accessToken = this.jwtService.sign({
                sub,
                role
            }, {
                secret: this.configService.get('JWT_SECRET'),
                expiresIn
            });
            return {
                accessToken,
                expiresIn
            };
        } catch (error) {
            throw new _common.UnauthorizedException('Invalid refresh token');
        }
    }
    async googleLogin(req) {
        if (!req.user) return 'No user from google';
        const user = await this.getUserByEmail(req.user.email);
        return user;
    }
    async forgotPassword(dto) {
        const user = await this.getUserByEmail(dto.email);
        if (user.isBlockedUntil && user.isBlockedUntil > new Date()) {
            throw new _common.UnauthorizedException('User is blocked');
        }
        if (!user.isVerified) {
            throw new _common.BadRequestException('Email not verified');
        }
        const existingToken = await this.em.findOne(_entities.Token, {
            user: {
                email: dto.email
            },
            type: _constants.TokenType.PASSWORD_RESET
        });
        const count = existingToken ? existingToken.count : 0;
        if (existingToken) this.em.remove(existingToken);
        if (count > 5) {
            await this.em.flush();
            throw new _common.BadRequestException('Too many requests');
        }
        const token = new _entities.Token({
            user,
            type: _constants.TokenType.PASSWORD_RESET,
            count: count + 1
        });
        await this.em.persistAndFlush(token);
        this.eventEmitter.emitAsync(_constants.Account.PASSWORD_RESET, new _events.PasswordResetEvent(user, token));
        return {
            message: 'Password reset link sent',
            passwordResetCount: count
        };
    }
    async resetPassword(dto) {
        const token = await this.em.findOne(_entities.Token, {
            type: _constants.TokenType.PASSWORD_RESET,
            user: {
                email: dto.email
            }
        });
        if (!token || token.expiresAt < new Date()) {
            throw new _common.NotFoundException('Token not found or expired');
        }
        if (!await token.verifyOtp(dto.otp)) {
            throw new _common.UnauthorizedException('Invalid OTP');
        }
        token.user.password = dto.password;
        await this.em.removeAndFlush(token);
        this.eventEmitter.emit(_constants.Account.PASSWORD_RESET, token.user.userId);
        return this.login({
            email: dto.email,
            password: dto.password
        });
    }
    async requestEmailVerification(email) {
        const user = await this.getUserByEmail(email);
        if (user.isVerified) {
            throw new _common.BadRequestException('Email already verified');
        }
        const existingToken = await this.em.findOne(_entities.Token, {
            user: {
                email
            },
            type: _constants.TokenType.EMAIL_VERIFICATION
        });
        const count = existingToken ? existingToken.count : 0;
        if (existingToken) this.em.remove(existingToken);
        if (count > 5) {
            await this.em.flush();
            throw new _common.BadRequestException('Too many requests');
        }
        const token = new _entities.Token({
            user,
            type: _constants.TokenType.EMAIL_VERIFICATION,
            count: count + 1
        });
        await this.em.persistAndFlush(token);
        this.eventEmitter.emitAsync(_constants.Account.CREATED, new _events.AccountCreatedEvent(user, token));
    }
    async clearRefreshToken(payload) {
        const hashedToken = await this.verifyRefreshToken(payload.refreshToken, payload.userId);
        const tokens = await this.cacheManager.get(payload.userId) || [];
        const index = tokens.indexOf(hashedToken);
        if (index > -1) tokens.splice(index, 1);
        await this.cacheManager.set(payload.userId, tokens, this.configService.get('JWT_REFRESH_EXPIRATION_TIME') ?? 60 * 60 * 24 * 7);
    }
    async verifyEmail(dto) {
        const token = await this.em.findOne(_entities.Token, {
            type: _constants.TokenType.EMAIL_VERIFICATION,
            user: {
                email: dto.email
            }
        });
        if (!token || token.expiresAt < new Date()) {
            throw new _common.NotFoundException('Token not found or expired');
        }
        if (!await token.verifyOtp(dto.otp)) {
            throw new _common.UnauthorizedException('Invalid OTP');
        }
        if (token.user.isVerified) {
            throw new _common.BadRequestException('Email already verified');
        }
        token.user.isVerified = true;
        token.user.emailVerifiedAt = new Date();
        await this.em.removeAndFlush(token);
    }
    async verifyRefreshToken(refreshToken, userId) {
        const tokens = await this.cacheManager.get(userId);
        for (const token of tokens){
            if (await _argon2.verify(token, refreshToken)) return token;
        }
        throw new _common.UnauthorizedException('Invalid refresh token');
    }
    async cacheRefreshToken(payload) {
        const tokens = await this.cacheManager.get(payload.userId) || [];
        tokens.push(await _argon2.hash(payload.refreshToken));
        await this.cacheManager.set(payload.userId, tokens, this.configService.get('JWT_REFRESH_EXPIRATION_TIME') ?? 60 * 60 * 24 * 7);
    }
    clearAllRefreshTokens(userId) {
        this.cacheManager.del(userId);
    }
    constructor(cacheManager, userService, jwtService, configService, eventEmitter, em){
        this.cacheManager = cacheManager;
        this.userService = userService;
        this.jwtService = jwtService;
        this.configService = configService;
        this.eventEmitter = eventEmitter;
        this.em = em;
    }
};
_ts_decorate([
    (0, _eventemitter.OnEvent)(_constants.Account.LOGGED_OUT),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _events.AccountLoggedOutEvent === "undefined" ? Object : _events.AccountLoggedOutEvent
    ]),
    _ts_metadata("design:returntype", Promise)
], AuthService.prototype, "clearRefreshToken", null);
_ts_decorate([
    (0, _eventemitter.OnEvent)('login.success'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _events.AccountLoggedOutEvent === "undefined" ? Object : _events.AccountLoggedOutEvent
    ]),
    _ts_metadata("design:returntype", Promise)
], AuthService.prototype, "cacheRefreshToken", null);
_ts_decorate([
    (0, _eventemitter.OnEvent)(_constants.Account.PASSWORD_RESET),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", void 0)
], AuthService.prototype, "clearAllRefreshTokens", null);
AuthService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_cachemanager.CACHE_MANAGER)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _cachemanager1.Cache === "undefined" ? Object : _cachemanager1.Cache,
        typeof _userservice.UserService === "undefined" ? Object : _userservice.UserService,
        typeof _jwt.JwtService === "undefined" ? Object : _jwt.JwtService,
        typeof _config.ConfigService === "undefined" ? Object : _config.ConfigService,
        typeof _eventemitter.EventEmitter2 === "undefined" ? Object : _eventemitter.EventEmitter2,
        typeof _postgresql.EntityManager === "undefined" ? Object : _postgresql.EntityManager
    ])
], AuthService);

//# sourceMappingURL=auth.service.js.map