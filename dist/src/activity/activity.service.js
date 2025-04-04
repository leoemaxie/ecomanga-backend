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
exports.ActivityService = void 0;
const common_1 = require("@nestjs/common");
const postgresql_1 = require("@mikro-orm/postgresql");
const services_1 = require("../common/services");
const entities_1 = require("../entities");
const dto_1 = require("./dto");
const event_emitter_1 = require("@nestjs/event-emitter");
const constants_1 = require("../common/constants");
const events_1 = require("../common/events");
let ActivityService = class ActivityService {
    em;
    hs;
    constructor(em, hs) {
        this.em = em;
        this.hs = hs;
    }
    async createActivity(payload) {
        const activity = new entities_1.Activity(payload);
        await this.em.persistAndFlush(activity);
    }
    async getActivity(id, userId) {
        const fields = this.hs.getFieldsFromDto(entities_1.Activity, dto_1.GetActivityDto);
        return this.em.findOne(entities_1.Activity, { id, user: userId }, { fields, populate: false });
    }
    async getActivities(userId, query) {
        const fields = this.hs.getFieldsFromDto(entities_1.Activity, dto_1.ListActivityDto);
        const baseQuery = this.hs.buildQuery(query, fields);
        const range = this.hs.buildRangeQuery(query);
        return this.em.find(entities_1.Activity, { user: userId, ...this.hs.sanitizeQuery(query), ...range }, { ...baseQuery });
    }
    async deleteActivity(id, userId) {
        const activity = await this.em.findOneOrFail(entities_1.Activity, id);
        this.hs.verifyOwnership(entities_1.Activity, userId, () => activity.user.id === userId);
        await this.em.removeAndFlush(activity);
    }
    async deleteActivities(userId, query) {
        const { priority } = query;
        const filter = priority ? { priority } : {};
        const range = this.hs.buildRangeQuery(query);
        await this.em.nativeDelete(entities_1.Activity, {
            user: userId,
            ...filter,
            ...range,
        });
    }
};
exports.ActivityService = ActivityService;
__decorate([
    (0, event_emitter_1.OnEvent)(constants_1.Account.LOGGEDIN),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [events_1.UserLoggedInEvent]),
    __metadata("design:returntype", Promise)
], ActivityService.prototype, "createActivity", null);
exports.ActivityService = ActivityService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager,
        services_1.HelperService])
], ActivityService);
//# sourceMappingURL=activity.service.js.map