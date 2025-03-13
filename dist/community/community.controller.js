"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CommunityController", {
    enumerable: true,
    get: function() {
        return CommunityController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../common/decorators");
const _dto = require("./dto");
const _entities = require("../entities");
const _communityservice = require("./community.service");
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
let CommunityController = class CommunityController {
    findAll(query) {
        return this.communityService.findAll(query);
    }
    findOne(id) {
        return this.communityService.findOne(id);
    }
    update(id, userId, updateCommunityDto) {
        return this.communityService.update(id, userId, updateCommunityDto);
    }
    remove(id, userId) {
        return this.communityService.remove(id, userId);
    }
    removeAll(userId) {
        return this.communityService.removeAll(userId);
    }
    create(user, createCommunityDto) {
        return this.communityService.create(createCommunityDto, user);
    }
    join(id, user) {
        return this.communityService.join(id, user);
    }
    leave(id, user) {
        return this.communityService.leave(id, user);
    }
    getMembers(id) {
        return this.communityService.getMembers(id);
    }
    getMember(id, userId) {
        return this.communityService.getMember(id, userId);
    }
    constructor(communityService){
        this.communityService = communityService;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _swagger.ApiOperation)({
        summary: 'Get all communities'
    }),
    (0, _decorators.ApiDataResponse)(_entities.Community),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.CommunityQueryDto === "undefined" ? Object : _dto.CommunityQueryDto
    ]),
    _ts_metadata("design:returntype", void 0)
], CommunityController.prototype, "findAll", null);
_ts_decorate([
    (0, _common.Get)(':id'),
    (0, _swagger.ApiOperation)({
        summary: 'Get a community'
    }),
    (0, _decorators.ApiDataResponse)(_entities.Community),
    _ts_param(0, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], CommunityController.prototype, "findOne", null);
_ts_decorate([
    (0, _common.Patch)(':id'),
    (0, _swagger.ApiOperation)({
        summary: 'Update a community'
    }),
    (0, _decorators.ApiDataResponse)(_entities.Community),
    _ts_param(0, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_param(1, (0, _decorators.User)('id')),
    _ts_param(2, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        Number,
        typeof _dto.UpdateCommunityDto === "undefined" ? Object : _dto.UpdateCommunityDto
    ]),
    _ts_metadata("design:returntype", void 0)
], CommunityController.prototype, "update", null);
_ts_decorate([
    (0, _common.Delete)(':id'),
    (0, _swagger.ApiOperation)({
        summary: 'Delete a community'
    }),
    (0, _decorators.NoContent)({
        summary: 'Delete a community',
        description: 'Community deleted successfully'
    }),
    _ts_param(0, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_param(1, (0, _decorators.User)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], CommunityController.prototype, "remove", null);
_ts_decorate([
    (0, _common.Delete)(),
    (0, _swagger.ApiOperation)({
        summary: 'Delete all communities'
    }),
    (0, _decorators.NoContent)({
        summary: 'Delete all communities',
        description: 'Communities deleted successfully'
    }),
    _ts_param(0, (0, _decorators.User)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], CommunityController.prototype, "removeAll", null);
_ts_decorate([
    (0, _common.Post)(),
    (0, _swagger.ApiOperation)({
        summary: 'Create a community'
    }),
    (0, _decorators.ApiDataResponse)(_entities.Community),
    _ts_param(0, (0, _decorators.User)()),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _entities.User === "undefined" ? Object : _entities.User,
        typeof _dto.CreateCommunityDto === "undefined" ? Object : _dto.CreateCommunityDto
    ]),
    _ts_metadata("design:returntype", void 0)
], CommunityController.prototype, "create", null);
_ts_decorate([
    (0, _common.Post)(':id/join'),
    (0, _swagger.ApiOperation)({
        summary: 'Join a community'
    }),
    (0, _decorators.ApiDataResponse)(_entities.Community),
    _ts_param(0, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_param(1, (0, _decorators.User)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        typeof _entities.User === "undefined" ? Object : _entities.User
    ]),
    _ts_metadata("design:returntype", void 0)
], CommunityController.prototype, "join", null);
_ts_decorate([
    (0, _common.Post)(':id/leave'),
    (0, _swagger.ApiOperation)({
        summary: 'Leave a community'
    }),
    (0, _decorators.ApiDataResponse)(_entities.Community),
    _ts_param(0, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_param(1, (0, _decorators.User)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        typeof _entities.User === "undefined" ? Object : _entities.User
    ]),
    _ts_metadata("design:returntype", void 0)
], CommunityController.prototype, "leave", null);
_ts_decorate([
    (0, _common.Get)(':id/members'),
    (0, _swagger.ApiOperation)({
        summary: 'Get all members of a community'
    }),
    (0, _decorators.ApiDataResponse)(_entities.User),
    _ts_param(0, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], CommunityController.prototype, "getMembers", null);
_ts_decorate([
    (0, _common.Get)(':id/members/:userId'),
    (0, _swagger.ApiOperation)({
        summary: 'Get a member of a community'
    }),
    (0, _decorators.ApiDataResponse)(_entities.User),
    _ts_param(0, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_param(1, (0, _common.Param)('userId', _common.ParseIntPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], CommunityController.prototype, "getMember", null);
CommunityController = _ts_decorate([
    (0, _common.Controller)('community'),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.ApiException)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _communityservice.CommunityService === "undefined" ? Object : _communityservice.CommunityService
    ])
], CommunityController);

//# sourceMappingURL=community.controller.js.map