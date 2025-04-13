"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const event_emitter_1 = require("@nestjs/event-emitter");
const config_1 = require("@nestjs/config");
const cache_manager_1 = require("@nestjs/cache-manager");
const postgresql_1 = require("@mikro-orm/postgresql");
const argon = __importStar(require("argon2"));
const user_service_1 = require("../user/user.service");
const constants_1 = require("../common/constants");
const events_1 = require("../common/events");
const entities_1 = require("../entities");
let AuthService = class AuthService {
    cacheManager;
    userService;
    jwtService;
    configService;
    eventEmitter;
    em;
    constructor(cacheManager, userService, jwtService, configService, eventEmitter, em) {
        this.cacheManager = cacheManager;
        this.userService = userService;
        this.jwtService = jwtService;
        this.configService = configService;
        this.eventEmitter = eventEmitter;
        this.em = em;
    }
    async getUserByEmail(email) {
        const user = await this.userService.findByEmail(email);
        if (!user)
            throw new common_1.NotFoundException('User not found');
        return user;
    }
    async generateTokens(user, deviceId) {
        const payload = { sub: user.userId, role: user.role, device: deviceId };
        const accessToken = this.jwtService.sign(payload, {
            secret: this.configService.get('JWT_SECRET'),
            expiresIn: this.configService.get('JWT_EXPIRATION_TIME') ?? '60d',
        });
        const refreshToken = this.jwtService.sign(payload, {
            secret: this.configService.get('JWT_REFRESH_SECRET'),
            expiresIn: this.configService.get('JWT_REFRESH_EXPIRATION_TIME') ?? '7d',
        });
        return { accessToken, refreshToken };
    }
    async validateUser(email, password) {
        const user = await this.getUserByEmail(email);
        if (!(await user.verifyPassword(password))) {
            throw new common_1.UnauthorizedException('Invalid email address or password');
        }
        if (user.isBlockedUntil && user.isBlockedUntil > new Date()) {
            throw new common_1.UnauthorizedException('User is blocked');
        }
        return user;
    }
    async login(loginDto) {
        const user = await this.validateUser(loginDto.email, loginDto.password);
        await this.userService.login(user, loginDto.deviceId);
        const tokens = await this.generateTokens(user, loginDto.deviceId);
        this.eventEmitter.emitAsync(constants_1.Account.LOGGEDIN, new events_1.UserLoggedInEvent(user));
        this.eventEmitter.emitAsync('login.success', tokens);
        await this.cacheManager.set(user.userId, argon.hash(tokens.refreshToken), 60 * 60 * 24 * 7);
        return { userId: user.userId, ...tokens };
    }
    async logout(logoutDto) {
        this.eventEmitter.emitAsync(constants_1.Account.LOGGED_OUT, new events_1.AccountLoggedOutEvent(logoutDto.id, logoutDto.token));
    }
    async refresh(refreshToken) {
        try {
            const { sub, role } = this.jwtService.verify(refreshToken, {
                secret: this.configService.get('JWT_REFRESH_SECRET'),
            });
            await this.verifyRefreshToken(refreshToken, sub);
            const expiresIn = this.configService.get('JWT_EXPIRATION_TIME') ?? 3600;
            const accessToken = this.jwtService.sign({ sub, role }, { secret: this.configService.get('JWT_SECRET'), expiresIn });
            return { accessToken, expiresIn };
        }
        catch (error) {
            throw new common_1.UnauthorizedException('Invalid refresh token');
        }
    }
    async googleLogin(req) {
        if (!req.user)
            return 'No user from google';
        const user = await this.getUserByEmail(req.user.email);
        return user;
    }
    async forgotPassword(dto) {
        const user = await this.getUserByEmail(dto.email);
        if (user.isBlockedUntil && user.isBlockedUntil > new Date()) {
            throw new common_1.UnauthorizedException('User is blocked');
        }
        if (!user.isVerified) {
            throw new common_1.BadRequestException('Email not verified');
        }
        const existingToken = await this.em.findOne(entities_1.Token, {
            user: { email: dto.email },
            type: constants_1.TokenType.PASSWORD_RESET,
        });
        const count = existingToken ? existingToken.count : 0;
        if (existingToken)
            this.em.remove(existingToken);
        if (count > 5) {
            await this.em.flush();
            throw new common_1.BadRequestException('Too many requests');
        }
        const token = new entities_1.Token({
            user,
            type: constants_1.TokenType.PASSWORD_RESET,
            count: count + 1,
        });
        await this.em.persistAndFlush(token);
        this.eventEmitter.emitAsync(constants_1.Account.PASSWORD_RESET, new events_1.PasswordResetEvent(user, token));
        return { message: 'Password reset link sent', passwordResetCount: count };
    }
    async resetPassword(dto) {
        const token = await this.em.findOne(entities_1.Token, {
            type: constants_1.TokenType.PASSWORD_RESET,
            user: { email: dto.email },
        });
        if (!token || token.expiresAt < new Date()) {
            throw new common_1.NotFoundException('Token not found or expired');
        }
        if (!(await token.verifyOtp(dto.otp))) {
            throw new common_1.UnauthorizedException('Invalid OTP');
        }
        token.user.password = dto.password;
        await this.em.removeAndFlush(token);
        this.eventEmitter.emit(constants_1.Account.PASSWORD_RESET, token.user.userId);
        return this.login({ email: dto.email, password: dto.password });
    }
    async requestEmailVerification(email) {
        const user = await this.getUserByEmail(email);
        if (user.isVerified) {
            throw new common_1.BadRequestException('Email already verified');
        }
        const existingToken = await this.em.findOne(entities_1.Token, {
            user: { email },
            type: constants_1.TokenType.EMAIL_VERIFICATION,
        });
        const count = existingToken ? existingToken.count : 0;
        if (existingToken)
            this.em.remove(existingToken);
        if (count > 5) {
            await this.em.flush();
            throw new common_1.BadRequestException('Too many requests');
        }
        const token = new entities_1.Token({
            user,
            type: constants_1.TokenType.EMAIL_VERIFICATION,
            count: count + 1,
        });
        await this.em.persistAndFlush(token);
        this.eventEmitter.emitAsync(constants_1.Account.CREATED, new events_1.AccountCreatedEvent(user, token));
    }
    async clearRefreshToken(payload) {
        const hashedToken = await this.verifyRefreshToken(payload.refreshToken, payload.userId);
        const tokens = (await this.cacheManager.get(payload.userId)) || [];
        const index = tokens.indexOf(hashedToken);
        if (index > -1)
            tokens.splice(index, 1);
        await this.cacheManager.set(payload.userId, tokens, this.configService.get('JWT_REFRESH_EXPIRATION_TIME') ?? 60 * 60 * 24 * 7);
    }
    async verifyEmail(dto) {
        const token = await this.em.findOne(entities_1.Token, {
            type: constants_1.TokenType.EMAIL_VERIFICATION,
            user: { email: dto.email },
        });
        if (!token || token.expiresAt < new Date()) {
            throw new common_1.NotFoundException('Token not found or expired');
        }
        if (!(await token.verifyOtp(dto.otp))) {
            throw new common_1.UnauthorizedException('Invalid OTP');
        }
        if (token.user.isVerified) {
            throw new common_1.BadRequestException('Email already verified');
        }
        token.user.isVerified = true;
        token.user.emailVerifiedAt = new Date();
        await this.em.removeAndFlush(token);
    }
    async verifyRefreshToken(refreshToken, userId) {
        const tokens = await this.cacheManager.get(userId);
        for (const token of tokens) {
            if (await argon.verify(token, refreshToken))
                return token;
        }
        throw new common_1.UnauthorizedException('Invalid refresh token');
    }
    async cacheRefreshToken(payload) {
        const tokens = (await this.cacheManager.get(payload.userId)) || [];
        tokens.push(await argon.hash(payload.refreshToken));
        await this.cacheManager.set(payload.userId, tokens, this.configService.get('JWT_REFRESH_EXPIRATION_TIME') ?? 60 * 60 * 24 * 7);
    }
    clearAllRefreshTokens(userId) {
        this.cacheManager.del(userId);
    }
};
exports.AuthService = AuthService;
__decorate([
    (0, event_emitter_1.OnEvent)(constants_1.Account.LOGGED_OUT),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [events_1.AccountLoggedOutEvent]),
    __metadata("design:returntype", Promise)
], AuthService.prototype, "clearRefreshToken", null);
__decorate([
    (0, event_emitter_1.OnEvent)('login.success'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [events_1.AccountLoggedOutEvent]),
    __metadata("design:returntype", Promise)
], AuthService.prototype, "cacheRefreshToken", null);
__decorate([
    (0, event_emitter_1.OnEvent)(constants_1.Account.PASSWORD_RESET),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AuthService.prototype, "clearAllRefreshTokens", null);
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [Object, user_service_1.UserService,
        jwt_1.JwtService,
        config_1.ConfigService,
        event_emitter_1.EventEmitter2,
        postgresql_1.EntityManager])
], AuthService);
//# sourceMappingURL=auth.service.js.map