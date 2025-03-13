"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "LeaderboardController", {
    enumerable: true,
    get: function() {
        return LeaderboardController;
    }
});
const _common = require("@nestjs/common");
const _leaderboardservice = require("./leaderboard.service");
const _createleaderboarddto = require("./dto/create-leaderboard.dto");
const _updateleaderboarddto = require("./dto/update-leaderboard.dto");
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
let LeaderboardController = class LeaderboardController {
    create(createLeaderboardDto) {
        return this.leaderboardService.create(createLeaderboardDto);
    }
    findAll() {
        return this.leaderboardService.findAll();
    }
    findOne(id) {
        return this.leaderboardService.findOne(+id);
    }
    update(id, updateLeaderboardDto) {
        return this.leaderboardService.update(+id, updateLeaderboardDto);
    }
    remove(id) {
        return this.leaderboardService.remove(+id);
    }
    constructor(leaderboardService){
        this.leaderboardService = leaderboardService;
    }
};
_ts_decorate([
    (0, _common.Post)(),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _createleaderboarddto.CreateLeaderboardDto === "undefined" ? Object : _createleaderboarddto.CreateLeaderboardDto
    ]),
    _ts_metadata("design:returntype", void 0)
], LeaderboardController.prototype, "create", null);
_ts_decorate([
    (0, _common.Sse)('events'),
    (0, _common.Get)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", void 0)
], LeaderboardController.prototype, "findAll", null);
_ts_decorate([
    (0, _common.Get)(':id'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", void 0)
], LeaderboardController.prototype, "findOne", null);
_ts_decorate([
    (0, _common.Patch)(':id'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _updateleaderboarddto.UpdateLeaderboardDto === "undefined" ? Object : _updateleaderboarddto.UpdateLeaderboardDto
    ]),
    _ts_metadata("design:returntype", void 0)
], LeaderboardController.prototype, "update", null);
_ts_decorate([
    (0, _common.Delete)(':id'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", void 0)
], LeaderboardController.prototype, "remove", null);
LeaderboardController = _ts_decorate([
    (0, _common.Controller)('leaderboard'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _leaderboardservice.LeaderboardService === "undefined" ? Object : _leaderboardservice.LeaderboardService
    ])
], LeaderboardController);

//# sourceMappingURL=leaderboard.controller.js.map