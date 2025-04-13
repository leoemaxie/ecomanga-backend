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
exports.BadgeService = void 0;
const common_1 = require("@nestjs/common");
const postgresql_1 = require("@mikro-orm/postgresql");
const entities_1 = require("../entities");
const services_1 = require("../common/services");
let BadgeService = class BadgeService {
    em;
    fs;
    constructor(em, fs) {
        this.em = em;
        this.fs = fs;
    }
    async create(dto, user) {
        const badge = new entities_1.Badge({ ...dto, issuer: user });
        await this.em.persistAndFlush(badge);
        return badge;
    }
    async update(id, userId, dto) {
        const badge = await this.em.findOneOrFail(entities_1.Badge, { id, issuer: userId });
        badge.assign(dto);
        await this.em.flush();
        return badge;
    }
    async findOne(id, userId) {
        const badge = await this.em.findOneOrFail(entities_1.Badge, { id, issuer: userId });
        return badge;
    }
    async updateIcon(id, userId, file) {
        const badge = await this.em.findOneOrFail(entities_1.Badge, { id, issuer: userId });
        return this.fs.upload(badge, id, 'icon', file);
    }
    async removeIcon(id, userId) {
        const badge = await this.em.findOneOrFail(entities_1.Badge, { id, issuer: userId });
        return this.fs.remove(badge, badge.icon, 'icon');
    }
    async findAll(userId, query) {
        const badges = await this.em.find(entities_1.Badge, {
            ...query,
            issuer: userId,
        });
        return badges;
    }
    async findAssignable(query) {
        return this.em.find(entities_1.Badge, {});
    }
    async assign(id, userId, assigneeId) {
        const badge = await this.em.findOneOrFail(entities_1.Badge, { id, issuer: userId });
        const assignee = await this.em.findOneOrFail(entities_1.User, assigneeId);
        const newUserBadge = new entities_1.UserBadge(assignee, badge);
        await this.em.persistAndFlush(newUserBadge);
    }
    async unassign(id, userId, assigneeId) {
        const badge = await this.em.findOneOrFail(entities_1.Badge, { id, issuer: userId });
        const assignee = await this.em.findOneOrFail(entities_1.User, assigneeId);
        const userBadge = await this.em.findOneOrFail(entities_1.UserBadge, {
            badge,
            user: assignee,
        });
        await this.em.removeAndFlush(userBadge);
    }
    async remove(id, userId) {
        await this.em.nativeDelete(entities_1.Badge, { id, issuer: userId });
    }
    async removeAll(userId) {
        await this.em.nativeDelete(entities_1.Badge, { issuer: userId });
    }
};
exports.BadgeService = BadgeService;
exports.BadgeService = BadgeService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager,
        services_1.FileService])
], BadgeService);
//# sourceMappingURL=badge.service.js.map