"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CommunityService", {
    enumerable: true,
    get: function() {
        return CommunityService;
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
let CommunityService = class CommunityService {
    async create(dto, user) {
        const community = new _entities.Community({
            ...dto,
            creator: user
        });
        await this.em.persistAndFlush(community);
        return community;
    }
    async update(id, userId, dto) {
        const community = await this.em.findOneOrFail(_entities.Community, {
            id,
            creator: userId
        });
        community.assign(dto);
        await this.em.flush();
        return community;
    }
    async findOne(id) {
        const community = await this.em.findOne(_entities.Community, id);
        if (!community) throw new _common.NotFoundException('Community not found');
        return community;
    }
    async findAll(query) {
        const communities = await this.em.find(_entities.Community, {
            ...query
        });
        return communities;
    }
    async remove(id, userId) {
        await this.em.nativeDelete(_entities.Community, {
            id,
            creator: userId
        });
    }
    async removeAll(userId) {
        await this.em.nativeDelete(_entities.Community, {
            creator: userId
        });
    }
    async join(id, user) {
        const community = await this.em.findOne(_entities.Community, {
            id
        });
        if (!community) throw new _common.NotFoundException('Community not found');
        community.members.add(user);
        await this.em.flush();
        return community;
    }
    async leave(id, user) {
        const community = await this.em.findOne(_entities.Community, {
            id
        });
        if (!community) throw new _common.NotFoundException('Community not found');
        community.members.remove(user);
        await this.em.flush();
        return community;
    }
    async getMembers(id) {
        const community = await this.em.findOne(_entities.Community, {
            id
        });
        if (!community) throw new _common.NotFoundException('Community not found');
        return community.members.getItems();
    }
    async getMember(id, userId) {
        const community = await this.em.findOneOrFail(_entities.Community, {
            id
        });
        const member = community.members.getItems().find((m)=>m.id === userId);
        return member;
    }
    async getCommunities(userId) {
        const communities = await this.em.find(_entities.Community, {
            creator: userId
        });
        return communities;
    }
    constructor(em, hs){
        this.em = em;
        this.hs = hs;
    }
};
CommunityService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _postgresql.EntityManager === "undefined" ? Object : _postgresql.EntityManager,
        typeof _services.HelperService === "undefined" ? Object : _services.HelperService
    ])
], CommunityService);

//# sourceMappingURL=community.service.js.map