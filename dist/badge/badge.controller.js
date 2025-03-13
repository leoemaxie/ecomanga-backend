"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "BadgeController", {
    enumerable: true,
    get: function() {
        return BadgeController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../common/decorators");
const _dto = require("./dto");
const _badgeservice = require("./badge.service");
const _constants = require("../common/constants");
const _entities = require("../entities");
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
let BadgeController = class BadgeController {
    create(user, createBadgeDto) {
        return this.badgeService.create(createBadgeDto, user);
    }
    update(id, userId, updateBadgeDto) {
        return this.badgeService.update(id, userId, updateBadgeDto);
    }
    findOne(id, userId) {
        return this.badgeService.findOne(id, userId);
    }
    findAll(userId, query) {
        return this.badgeService.findAll(userId, query);
    }
    remove(id, userId) {
        return this.badgeService.remove(id, userId);
    }
    removeAll(userId) {
        return this.badgeService.removeAll(userId);
    }
    constructor(badgeService){
        this.badgeService = badgeService;
    }
};
_ts_decorate([
    (0, _common.Post)(),
    (0, _swagger.ApiOperation)({
        summary: 'Create a badge. Requires Admin Priviledge'
    }),
    (0, _decorators.ApiDataResponse)(_dto.GetBadgeDto, {
        status: _common.HttpStatus.CREATED
    }),
    _ts_param(0, (0, _decorators.User)()),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _entities.User === "undefined" ? Object : _entities.User,
        typeof _dto.CreateBadgeDto === "undefined" ? Object : _dto.CreateBadgeDto
    ]),
    _ts_metadata("design:returntype", void 0)
], BadgeController.prototype, "create", null);
_ts_decorate([
    (0, _common.Patch)(':id'),
    (0, _swagger.ApiOperation)({
        summary: 'Update a badge. Requires Admin Priviledge'
    }),
    (0, _decorators.ApiDataResponse)(_dto.GetBadgeDto),
    _ts_param(0, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_param(1, (0, _decorators.User)('id')),
    _ts_param(2, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        Number,
        typeof _dto.UpdateBadgeDto === "undefined" ? Object : _dto.UpdateBadgeDto
    ]),
    _ts_metadata("design:returntype", void 0)
], BadgeController.prototype, "update", null);
_ts_decorate([
    (0, _common.Get)(':id'),
    (0, _swagger.ApiOperation)({
        summary: 'Get a badge. Requires Admin Priviledge'
    }),
    (0, _decorators.ApiDataResponse)(_dto.GetBadgeDto),
    _ts_param(0, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_param(1, (0, _decorators.User)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], BadgeController.prototype, "findOne", null);
_ts_decorate([
    (0, _common.Get)(),
    (0, _swagger.ApiOperation)({
        summary: 'Get all badges. Requires Admin Priviledge'
    }),
    (0, _decorators.ApiPaginatedResponse)(_dto.ListBadgeDto),
    _ts_param(0, (0, _decorators.User)('id')),
    _ts_param(1, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        typeof _dto.BadgeQueryDto === "undefined" ? Object : _dto.BadgeQueryDto
    ]),
    _ts_metadata("design:returntype", void 0)
], BadgeController.prototype, "findAll", null);
_ts_decorate([
    (0, _common.Delete)(':id'),
    (0, _swagger.ApiOperation)({
        summary: 'Delete a badge. Requires Admin Priviledge'
    }),
    (0, _decorators.NoContent)(),
    _ts_param(0, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_param(1, (0, _decorators.User)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], BadgeController.prototype, "remove", null);
_ts_decorate([
    (0, _common.Delete)(),
    (0, _swagger.ApiOperation)({
        summary: 'Delete all badges. Requires Admin Priviledge'
    }),
    (0, _decorators.NoContent)(),
    _ts_param(0, (0, _decorators.User)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], BadgeController.prototype, "removeAll", null);
BadgeController = _ts_decorate([
    (0, _common.Controller)('badge'),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.Roles)([
        _constants.Role.ADMIN
    ]),
    (0, _decorators.ApiException)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _badgeservice.BadgeService === "undefined" ? Object : _badgeservice.BadgeService
    ])
], BadgeController);

//# sourceMappingURL=badge.controller.js.map