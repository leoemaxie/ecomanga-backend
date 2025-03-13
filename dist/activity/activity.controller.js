"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ActivityController", {
    enumerable: true,
    get: function() {
        return ActivityController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _activityservice = require("./activity.service");
const _decorators = require("../common/decorators");
const _dto = require("./dto");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
function _ts_param(paramIndex, decorator) {
    return function(target, key) {
        decorator(target, key, paramIndex);
    };
}
let ActivityController = class ActivityController {
    findAll(userId, query) {
        return this.activityService.getActivities(userId, query);
    }
    findOne(userId, id) {
        return this.activityService.getActivity(id, userId);
    }
    remove(userId, id) {
        return this.activityService.deleteActivity(id, userId);
    }
    removeAll(userId, query) {
        return this.activityService.deleteActivities(userId, query);
    }
    constructor(activityService){
        this.activityService = activityService;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _swagger.ApiOperation)({
        summary: 'Get all activities'
    }),
    (0, _decorators.ApiPaginatedResponse)(_dto.ListActivityDto),
    _ts_param(0, (0, _decorators.User)('id')),
    _ts_param(1, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        typeof _dto.GetActivityQueryDto === "undefined" ? Object : _dto.GetActivityQueryDto
    ]),
    _ts_metadata("design:returntype", void 0)
], ActivityController.prototype, "findAll", null);
_ts_decorate([
    (0, _common.Get)(':id'),
    (0, _swagger.ApiOperation)({
        summary: 'Get an activity'
    }),
    (0, _decorators.ApiDataResponse)(_dto.GetActivityDto),
    _ts_param(0, (0, _decorators.User)('id')),
    _ts_param(1, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], ActivityController.prototype, "findOne", null);
_ts_decorate([
    (0, _common.Delete)(':id'),
    (0, _decorators.NoContent)({
        summary: 'Delete an activity',
        description: 'Activity deleted successfully'
    }),
    _ts_param(0, (0, _decorators.User)('id')),
    _ts_param(1, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], ActivityController.prototype, "remove", null);
_ts_decorate([
    (0, _common.Delete)(),
    (0, _decorators.NoContent)({
        summary: 'Delete all activities',
        description: 'Activities deleted successfully'
    }),
    _ts_param(0, (0, _decorators.User)('id')),
    _ts_param(1, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        typeof _dto.DeleteActivityQueryDto === "undefined" ? Object : _dto.DeleteActivityQueryDto
    ]),
    _ts_metadata("design:returntype", void 0)
], ActivityController.prototype, "removeAll", null);
ActivityController = _ts_decorate([
    (0, _common.Controller)('activity'),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.ApiException)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _activityservice.ActivityService === "undefined" ? Object : _activityservice.ActivityService
    ])
], ActivityController);

//# sourceMappingURL=activity.controller.js.map