"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "BadgeService", {
    enumerable: true,
    get: function() {
        return BadgeService;
    }
});
const _common = require("@nestjs/common");
const _postgresql = require("@mikro-orm/postgresql");
const _entities = require("../entities");
const _services = require("../common/services");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
let BadgeService = class BadgeService {
    async create(dto, user) {
        const badge = new _entities.Badge({
            ...dto,
            issuer: user
        });
        await this.em.persistAndFlush(badge);
        return badge;
    }
    async update(id, userId, dto) {
        const badge = await this.em.findOneOrFail(_entities.Badge, {
            id,
            issuer: userId
        });
        if (!badge) {
            throw new _common.NotFoundException('Badge not found');
        }
        badge.assign(dto);
        await this.em.flush();
        return badge;
    }
    async findOne(id, userId) {
        const badge = await this.em.findOneOrFail(_entities.Badge, {
            id,
            issuer: userId
        });
        return badge;
    }
    async findAll(userId, query) {
        const badges = await this.em.find(_entities.Badge, {
            ...query,
            issuer: userId
        });
        return badges;
    }
    async remove(id, userId) {
        await this.em.nativeDelete(_entities.Badge, {
            id,
            issuer: userId
        });
    }
    async removeAll(userId) {
        await this.em.nativeDelete(_entities.Badge, {
            issuer: userId
        });
    }
    constructor(em, hs){
        this.em = em;
        this.hs = hs;
    }
};
BadgeService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _postgresql.EntityManager === "undefined" ? Object : _postgresql.EntityManager,
        typeof _services.HelperService === "undefined" ? Object : _services.HelperService
    ])
], BadgeService);

//# sourceMappingURL=badge.service.js.map