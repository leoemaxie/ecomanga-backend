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
exports.ChallengeService = void 0;
const common_1 = require("@nestjs/common");
const postgresql_1 = require("@mikro-orm/postgresql");
const entities_1 = require("../entities");
const services_1 = require("../common/services");
let ChallengeService = class ChallengeService {
    em;
    hs;
    constructor(em, hs) {
        this.em = em;
        this.hs = hs;
    }
    async create(dto, user) {
        const challenge = new entities_1.Challenge({ ...dto, creator: user });
        await this.em.persistAndFlush(challenge);
        return challenge;
    }
    async update(id, userId, dto) {
        const challenge = await this.em.findOneOrFail(entities_1.Challenge, {
            id,
            creator: userId,
        });
        challenge.assign(dto);
        await this.em.flush();
        return challenge;
    }
    async findOne(id, userId) {
        const challenge = await this.em.findOneOrFail(entities_1.Challenge, {
            id,
            creator: userId,
        });
        return challenge;
    }
    async findAll(userId, query) {
        const challenges = await this.em.find(entities_1.Challenge, {
            ...query,
            creator: userId,
        });
        return challenges;
    }
    async remove(id, userId) {
        await this.em.nativeDelete(entities_1.Challenge, { id, creator: userId });
    }
    async removeAll(userId) {
        await this.em.nativeDelete(entities_1.Challenge, { creator: userId });
    }
};
exports.ChallengeService = ChallengeService;
exports.ChallengeService = ChallengeService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager,
        services_1.HelperService])
], ChallengeService);
//# sourceMappingURL=challenge.service.js.map