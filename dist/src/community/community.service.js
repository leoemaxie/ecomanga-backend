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
exports.CommunityService = void 0;
const common_1 = require("@nestjs/common");
const postgresql_1 = require("@mikro-orm/postgresql");
const entities_1 = require("../entities");
const services_1 = require("../common/services");
let CommunityService = class CommunityService {
    em;
    hs;
    constructor(em, hs) {
        this.em = em;
        this.hs = hs;
    }
    async create(dto, user) {
        const community = new entities_1.Community({ ...dto, creator: user });
        await this.em.persistAndFlush(community);
        return community;
    }
    async update(id, userId, dto) {
        const community = await this.em.findOneOrFail(entities_1.Community, {
            id,
            creator: userId,
        });
        community.assign(dto);
        await this.em.flush();
        return community;
    }
    async findOne(id) {
        const community = await this.em.findOne(entities_1.Community, id);
        if (!community)
            throw new common_1.NotFoundException('Community not found');
        return community;
    }
    async findAll(query) {
        const communities = await this.em.find(entities_1.Community, {
            ...query,
        });
        return communities;
    }
    async remove(id, userId) {
        await this.em.nativeDelete(entities_1.Community, {
            id,
            creator: userId,
        });
    }
    async removeAll(userId) {
        await this.em.nativeDelete(entities_1.Community, { creator: userId });
    }
    async join(id, user) {
        const community = await this.em.findOne(entities_1.Community, { id });
        if (!community)
            throw new common_1.NotFoundException('Community not found');
        community.members.add(user);
        await this.em.flush();
        return community;
    }
    async leave(id, user) {
        const community = await this.em.findOne(entities_1.Community, { id });
        if (!community)
            throw new common_1.NotFoundException('Community not found');
        community.members.remove(user);
        await this.em.flush();
        return community;
    }
    async getMembers(id) {
        const community = await this.em.findOne(entities_1.Community, { id });
        if (!community)
            throw new common_1.NotFoundException('Community not found');
        return community.members.getItems();
    }
    async getMember(id, userId) {
        const community = await this.em.findOneOrFail(entities_1.Community, { id });
        const member = community.members.getItems().find((m) => m.id === userId);
        return member;
    }
    async getCommunities(userId) {
        const communities = await this.em.find(entities_1.Community, { creator: userId });
        return communities;
    }
};
exports.CommunityService = CommunityService;
exports.CommunityService = CommunityService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager,
        services_1.HelperService])
], CommunityService);
//# sourceMappingURL=community.service.js.map