"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ChallengeController", {
    enumerable: true,
    get: function() {
        return ChallengeController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../common/decorators");
const _dto = require("./dto");
const _challengeservice = require("./challenge.service");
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
let ChallengeController = class ChallengeController {
    create(user, createChallengeDto) {
        return this.challengeService.create(createChallengeDto, user);
    }
    update(id, userId, updateChallengeDto) {
        return this.challengeService.update(id, userId, updateChallengeDto);
    }
    findOne(id, userId) {
        return this.challengeService.findOne(id, userId);
    }
    findAll(userId, query) {
        return this.challengeService.findAll(userId, query);
    }
    remove(id, userId) {
        return this.challengeService.remove(id, userId);
    }
    removeAll(userId) {
        return this.challengeService.removeAll(userId);
    }
    constructor(challengeService){
        this.challengeService = challengeService;
    }
};
_ts_decorate([
    (0, _common.Post)(),
    (0, _swagger.ApiOperation)({
        summary: 'Create Challenge. Requires Admin Priviledge'
    }),
    (0, _decorators.ApiDataResponse)(_dto.GetChallengeDto, {
        status: _common.HttpStatus.CREATED
    }),
    (0, _decorators.Roles)([
        _constants.Role.ADMIN
    ]),
    _ts_param(0, (0, _decorators.User)()),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _entities.User === "undefined" ? Object : _entities.User,
        typeof _dto.CreateChallengeDto === "undefined" ? Object : _dto.CreateChallengeDto
    ]),
    _ts_metadata("design:returntype", void 0)
], ChallengeController.prototype, "create", null);
_ts_decorate([
    (0, _common.Patch)(':id'),
    (0, _swagger.ApiOperation)({
        summary: 'Update Challenge. Requires Admin Priviledge'
    }),
    (0, _decorators.ApiDataResponse)(_dto.GetChallengeDto),
    (0, _decorators.Roles)([
        _constants.Role.ADMIN
    ]),
    _ts_param(0, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_param(1, (0, _decorators.User)('id')),
    _ts_param(2, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        Number,
        typeof _dto.UpdateChallengeDto === "undefined" ? Object : _dto.UpdateChallengeDto
    ]),
    _ts_metadata("design:returntype", void 0)
], ChallengeController.prototype, "update", null);
_ts_decorate([
    (0, _common.Get)(':id'),
    (0, _swagger.ApiOperation)({
        summary: 'Get Challenge'
    }),
    (0, _decorators.ApiDataResponse)(_dto.GetChallengeDto),
    _ts_param(0, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_param(1, (0, _decorators.User)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], ChallengeController.prototype, "findOne", null);
_ts_decorate([
    (0, _common.Get)(),
    (0, _swagger.ApiOperation)({
        summary: 'List Challenges'
    }),
    (0, _decorators.ApiPaginatedResponse)(_dto.ListChallengeDto),
    _ts_param(0, (0, _decorators.User)('id')),
    _ts_param(1, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        typeof _dto.ChallengeQueryDto === "undefined" ? Object : _dto.ChallengeQueryDto
    ]),
    _ts_metadata("design:returntype", void 0)
], ChallengeController.prototype, "findAll", null);
_ts_decorate([
    (0, _common.Delete)(':id'),
    (0, _swagger.ApiOperation)({
        summary: 'Delete Challenge. Requires Admin Priviledge'
    }),
    (0, _decorators.NoContent)(),
    (0, _decorators.Roles)([
        _constants.Role.ADMIN
    ]),
    _ts_param(0, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_param(1, (0, _decorators.User)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], ChallengeController.prototype, "remove", null);
_ts_decorate([
    (0, _common.Delete)(),
    (0, _decorators.NoContent)(),
    (0, _swagger.ApiOperation)({
        summary: 'Delete All Challenges. Requires Admin Priviledge'
    }),
    (0, _decorators.Roles)([
        _constants.Role.ADMIN
    ]),
    _ts_param(0, (0, _decorators.User)('id', _common.ParseIntPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], ChallengeController.prototype, "removeAll", null);
ChallengeController = _ts_decorate([
    (0, _common.Controller)('challenge'),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.ApiException)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _challengeservice.ChallengeService === "undefined" ? Object : _challengeservice.ChallengeService
    ])
], ChallengeController);

//# sourceMappingURL=challenge.controller.js.map