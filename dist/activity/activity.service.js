"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ActivityService", {
    enumerable: true,
    get: function() {
        return ActivityService;
    }
});
const _common = require("@nestjs/common");
const _postgresql = require("@mikro-orm/postgresql");
const _services = require("../common/services");
const _entities = require("../entities");
const _dto = require("./dto");
const _eventemitter = require("@nestjs/event-emitter");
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
let ActivityService = class ActivityService {
    async createActivity(payload) {
        const activity = new _entities.Activity(payload);
        await this.em.persistAndFlush(activity);
    }
    async getActivity(id, userId) {
        const activity = await this.em.findOne(_entities.Activity, id, {});
        this.hs.verifyOwnership(_entities.Activity, userId, ()=>activity.user.id === userId);
        return activity;
    }
    async getActivities(userId, query) {
        const { period, ...rest } = query;
        const options = period ? {
            filters: [
                period
            ],
            fields: Object.keys(_dto.GetActivityDto)
        } : {};
        const activities = await this.em.find(_entities.Activity, {
            user: userId
        }, options);
        return activities;
    }
    async deleteActivity(id, userId) {
        const activity = await this.em.findOne(_entities.Activity, id);
        this.hs.verifyOwnership(_entities.Activity, userId, ()=>activity.user.id === userId);
        await this.em.removeAndFlush(activity);
    }
    async deleteActivities(userId, query) {
        const { period, ...rest } = query;
        await this.em.nativeDelete(_entities.Activity, {
            user: userId,
            ...rest
        }, {
            filters: [
                period
            ]
        });
    }
    constructor(em, hs){
        this.em = em;
        this.hs = hs;
    }
};
_ts_decorate([
    (0, _eventemitter.OnEvent)(_constants.Account.LOGGEDIN),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _events.UserLoggedInEvent === "undefined" ? Object : _events.UserLoggedInEvent
    ]),
    _ts_metadata("design:returntype", Promise)
], ActivityService.prototype, "createActivity", null);
ActivityService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _postgresql.EntityManager === "undefined" ? Object : _postgresql.EntityManager,
        typeof _services.HelperService === "undefined" ? Object : _services.HelperService
    ])
], ActivityService);

//# sourceMappingURL=activity.service.js.map