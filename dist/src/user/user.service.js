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
exports.UserService = void 0;
const common_1 = require("@nestjs/common");
const postgresql_1 = require("@mikro-orm/postgresql");
const event_emitter_1 = require("@nestjs/event-emitter");
const entities_1 = require("../entities");
const services_1 = require("../common/services");
const dto_1 = require("./dto");
const constants_1 = require("../common/constants");
const events_1 = require("../common/events");
const dto_2 = require("../profile/dto");
let UserService = class UserService {
    eventEmitter;
    em;
    hs;
    fs;
    constructor(eventEmitter, em, hs, fs) {
        this.eventEmitter = eventEmitter;
        this.em = em;
        this.hs = hs;
        this.fs = fs;
    }
    async create(dto) {
        const duplicateFields = await this.findDuplicateFields({
            email: dto.email,
            username: dto.username,
            phoneNo: dto.phoneNo,
        });
        if (duplicateFields.length) {
            throw new common_1.ConflictException(duplicateFields.map((field) => `${field} already exists`));
        }
        const user = new entities_1.User(dto);
        const token = new entities_1.Token({
            user,
            type: constants_1.TokenType.EMAIL_VERIFICATION,
        });
        await this.em.persistAndFlush([user, token]);
        this.eventEmitter.emitAsync(constants_1.Account.CREATED, new events_1.AccountCreatedEvent(user, token));
        return this.hs.mapEntityToDto(user, dto_2.GetProfileDto);
    }
    async findOne(userId) {
        const user = await this.findById(userId);
        return this.hs.mapEntityToDto(user, dto_1.GetUserDto);
    }
    async createSocialUser(user) {
        await this.em.persistAndFlush(user);
        return this.findByEmail(user.email);
    }
    async update(userId, user, updateUserDto) {
        if (user.userId !== userId) {
            throw new common_1.ForbiddenException('You are not allowed to delete this user');
        }
        this.em.assign(user, updateUserDto);
        await this.em.persistAndFlush(user);
        return this.hs.mapEntityToDto(user, dto_1.GetUserDto);
    }
    async remove(userId, user) {
        if (user.userId !== userId) {
            throw new common_1.ForbiddenException('You are not allowed to delete this user');
        }
        await this.fs.remove(user, user.picture, 'picture');
        await this.em.removeAndFlush(user);
    }
    async findDuplicateFields(fields) {
        const existingUser = await this.em.findOne(entities_1.User, {
            $or: Object.entries(fields).map(([key, value]) => ({ [key]: value })),
        });
        if (!existingUser) {
            return [];
        }
        return Object.keys(fields).filter((key) => existingUser[key] === fields[key]);
    }
    async findById(userId) {
        return this.findByProperty('userId', userId);
    }
    async findByProperty(key, value) {
        return await this.em.findOneOrFail(entities_1.User, { [key]: value }, { populate: false });
    }
    async findByUsername(username) {
        return this.findByProperty('username', username);
    }
    async findByEmail(email) {
        return this.findByProperty('email', email);
    }
    async findAll(query) {
        const fields = this.hs.getFieldsFromDto(entities_1.User, dto_1.ListUserDto);
        const users = await this.em.find(entities_1.User, {
            ...this.hs.buildSearchQuery(query, [
                'username',
                'firstName',
                'lastName',
            ]),
            ...(query.role && { role: query.role }),
            role: { $ne: constants_1.Role.ADMIN },
        }, {
            ...this.hs.buildQuery(query, fields),
            fields,
        });
        return users;
    }
    async login(user, deviceId) {
        if (!deviceId)
            return user;
        let device = await this.em.findOneOrFail(entities_1.LoginDevice, {
            user,
            id: deviceId,
        });
        const userLogin = await this.em.findOneOrFail(entities_1.UserLogin, { user });
        if (device) {
            device.lastLogin = new Date();
            device.loginIp = userLogin?.lastLoginIp ?? 'Unknown';
            device.loginLocation = userLogin?.lastLoginLocation ?? 'Unknown';
        }
        else {
            device = new entities_1.LoginDevice({
                name: 'Unknown',
                type: constants_1.DeviceType.UNKNOWN,
                loginIp: userLogin?.lastLoginIp ?? 'Unknown',
                loginTime: new Date(),
                loginLocation: userLogin?.lastLoginLocation ?? 'Unknown',
                lastLogin: new Date(),
                user,
            });
        }
        await this.em.persistAndFlush([device, user]);
        return user;
    }
};
exports.UserService = UserService;
__decorate([
    (0, postgresql_1.Transactional)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [entities_1.User, Number]),
    __metadata("design:returntype", Promise)
], UserService.prototype, "login", null);
exports.UserService = UserService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        postgresql_1.EntityManager,
        services_1.HelperService,
        services_1.FileService])
], UserService);
//# sourceMappingURL=user.service.js.map