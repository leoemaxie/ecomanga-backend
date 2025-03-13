"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "UserService", {
    enumerable: true,
    get: function() {
        return UserService;
    }
});
const _common = require("@nestjs/common");
const _config = require("@nestjs/config");
const _postgresql = require("@mikro-orm/postgresql");
const _eventemitter = require("@nestjs/event-emitter");
const _cloudinary = require("cloudinary");
const _entities = require("../entities");
const _services = require("../common/services");
const _dto = require("./dto");
const _constants = require("../common/constants");
const _events = require("../common/events");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
let UserService = class UserService {
    async create(dto) {
        const duplicateFields = await this.findDuplicateFields({
            email: dto.email,
            username: dto.username,
            phoneNo: dto.phoneNo
        });
        if (duplicateFields.length) {
            throw new _common.ConflictException(duplicateFields.map((field)=>`${field} already exists`));
        }
        const user = new _entities.User(dto);
        const token = new _entities.Token({
            user,
            type: _constants.TokenType.EMAIL_VERIFICATION
        });
        await this.em.persistAndFlush([
            user,
            token
        ]);
        this.eventEmitter.emitAsync(_constants.Account.CREATED, new _events.AccountCreatedEvent(user, token));
        return this.hs.mapEntityToDto(user, _dto.GetUserDto);
    }
    async findOne(userId) {
        const user = await this.findById(userId);
        return this.hs.mapEntityToDto(user, _dto.GetUserDto);
    }
    async createSocialUser(user) {
        await this.em.persistAndFlush(user);
        return this.findByEmail(user.email);
    }
    async update(userId, user, updateUserDto) {
        if (user.userId !== userId) {
            throw new _common.ForbiddenException('You are not allowed to delete this user');
        }
        this.em.assign(user, updateUserDto);
        await this.em.persistAndFlush(user);
        return user;
    }
    async remove(userId, user) {
        if (user.userId !== userId) {
            throw new _common.ForbiddenException('You are not allowed to delete this user');
        }
        //TODO: Anonymise user posts, comments, reactions
        await this.removePicture(user);
        this.em.remove(user);
        await this.em.flush();
    }
    async findDuplicateFields(fields) {
        const existingUser = await this.em.findOne(_entities.User, {
            $or: Object.entries(fields).map(([key, value])=>({
                    [key]: value
                }))
        });
        if (!existingUser) {
            return [];
        }
        return Object.keys(fields).filter((key)=>existingUser[key] === fields[key]);
    }
    async findById(userId) {
        return this.findByProperty('userId', userId);
    }
    async findByProperty(key, value) {
        return await this.em.findOneOrFail(_entities.User, {
            [key]: value
        }, {
            populate: false
        });
    }
    async findByUsername(username) {
        return this.findByProperty('username', username);
    }
    async findByEmail(email) {
        return this.findByProperty('email', email);
    }
    async findAll(query) {
        const fields = this.hs.getFieldsFromDto(_entities.User, _dto.ListUserDto);
        const users = await this.em.find(_entities.User, {
            ...this.hs.buildQuery(query, [
                'username',
                'firstName',
                'lastName'
            ]),
            ...query.role && {
                role: query.role
            },
            role: {
                $ne: _constants.Role.ADMIN
            }
        }, {
            limit: query.limit,
            offset: query.offset,
            fields
        });
        return users;
    }
    async uploadPicture(user, file) {
        const { secure_url } = await _cloudinary.v2.uploader.upload(file.path);
        user.picture = secure_url;
        await this.em.persistAndFlush(user);
        return {
            data: {
                url: secure_url
            }
        };
    }
    async removePicture(user) {
        if (user.picture) {
            await _cloudinary.v2.uploader.destroy(user.picture);
            user.picture = null;
            await this.em.persistAndFlush(user);
        }
    }
    async login(user, deviceId) {
        if (!deviceId) return user;
        let device = await this.em.findOneOrFail(_entities.LoginDevice, {
            user,
            id: deviceId
        });
        const userLogin = await this.em.findOneOrFail(_entities.UserLogin, {
            user
        });
        if (device) {
            device.lastLogin = new Date();
            device.loginIp = userLogin?.lastLoginIp ?? 'Unknown';
            device.loginLocation = userLogin?.lastLoginLocation ?? 'Unknown';
        } else {
            device = new _entities.LoginDevice({
                name: 'Unknown',
                type: _constants.DeviceType.UNKNOWN,
                loginIp: userLogin?.lastLoginIp ?? 'Unknown',
                loginTime: new Date(),
                loginLocation: userLogin?.lastLoginLocation ?? 'Unknown',
                lastLogin: new Date(),
                user
            });
        }
        await this.em.persistAndFlush([
            device,
            user
        ]);
        return user;
    }
    constructor(eventEmitter, em, hs, configService){
        this.eventEmitter = eventEmitter;
        this.em = em;
        this.hs = hs;
        this.configService = configService;
        _cloudinary.v2.config({
            cloud_name: this.configService.get('CLOUDINARY_CLOUD_NAME'),
            api_key: this.configService.get('CLOUDINARY_API_KEY'),
            api_secret: this.configService.get('CLOUDINARY_API_SECRET')
        });
    }
};
_ts_decorate([
    (0, _postgresql.Transactional)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _entities.User === "undefined" ? Object : _entities.User,
        Number
    ]),
    _ts_metadata("design:returntype", Promise)
], UserService.prototype, "login", null);
UserService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _eventemitter.EventEmitter2 === "undefined" ? Object : _eventemitter.EventEmitter2,
        typeof _postgresql.EntityManager === "undefined" ? Object : _postgresql.EntityManager,
        typeof _services.HelperService === "undefined" ? Object : _services.HelperService,
        typeof _config.ConfigService === "undefined" ? Object : _config.ConfigService
    ])
], UserService);

//# sourceMappingURL=user.service.js.map