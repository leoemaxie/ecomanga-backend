"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ChallengeService", {
    enumerable: true,
    get: function() {
        return ChallengeService;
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
let ChallengeService = class ChallengeService {
    async create(dto, user) {
        const challenge = new _entities.Challenge({
            ...dto,
            creator: user
        });
        await this.em.persistAndFlush(challenge);
        return challenge;
    }
    async update(id, userId, dto) {
        const challenge = await this.em.findOneOrFail(_entities.Challenge, {
            id,
            creator: userId
        });
        challenge.assign(dto);
        await this.em.flush();
        return challenge;
    }
    async findOne(id, userId) {
        const challenge = await this.em.findOneOrFail(_entities.Challenge, {
            id,
            creator: userId
        });
        return challenge;
    }
    async findAll(userId, query) {
        const challenges = await this.em.find(_entities.Challenge, {
            ...query,
            creator: userId
        });
        return challenges;
    }
    async remove(id, userId) {
        await this.em.nativeDelete(_entities.Challenge, {
            id,
            creator: userId
        });
    }
    async removeAll(userId) {
        await this.em.nativeDelete(_entities.Challenge, {
            creator: userId
        });
    }
    constructor(em, hs){
        this.em = em;
        this.hs = hs;
    }
};
ChallengeService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _postgresql.EntityManager === "undefined" ? Object : _postgresql.EntityManager,
        typeof _services.HelperService === "undefined" ? Object : _services.HelperService
    ])
], ChallengeService);

//# sourceMappingURL=challenge.service.js.map