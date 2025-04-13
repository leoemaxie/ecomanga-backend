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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChallengeController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const decorators_1 = require("../common/decorators");
const dto_1 = require("./dto");
const challenge_service_1 = require("./challenge.service");
const constants_1 = require("../common/constants");
const entities_1 = require("../entities");
let ChallengeController = class ChallengeController {
    challengeService;
    constructor(challengeService) {
        this.challengeService = challengeService;
    }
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
};
exports.ChallengeController = ChallengeController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create Challenge. Requires Admin Priviledge' }),
    (0, decorators_1.ApiDataResponse)(dto_1.GetChallengeDto, { status: common_1.HttpStatus.CREATED }),
    (0, decorators_1.Roles)([constants_1.Role.ADMIN]),
    openapi.ApiResponse({ status: 201, type: require("../entities/challenge.entity").Challenge }),
    __param(0, (0, decorators_1.User)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [entities_1.User,
        dto_1.CreateChallengeDto]),
    __metadata("design:returntype", void 0)
], ChallengeController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Update Challenge. Requires Admin Priviledge' }),
    (0, decorators_1.ApiDataResponse)(dto_1.GetChallengeDto),
    (0, decorators_1.Roles)([constants_1.Role.ADMIN]),
    openapi.ApiResponse({ status: 200, type: require("../entities/challenge.entity").Challenge }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, decorators_1.User)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, dto_1.UpdateChallengeDto]),
    __metadata("design:returntype", void 0)
], ChallengeController.prototype, "update", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get Challenge' }),
    (0, decorators_1.ApiDataResponse)(dto_1.GetChallengeDto),
    openapi.ApiResponse({ status: 200, type: require("../entities/challenge.entity").Challenge }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, decorators_1.User)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], ChallengeController.prototype, "findOne", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'List Challenges' }),
    (0, decorators_1.ApiPaginatedResponse)(dto_1.ListChallengeDto),
    openapi.ApiResponse({ status: 200, type: [require("../entities/challenge.entity").Challenge] }),
    __param(0, (0, decorators_1.User)('id')),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, dto_1.ChallengeQueryDto]),
    __metadata("design:returntype", void 0)
], ChallengeController.prototype, "findAll", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete Challenge. Requires Admin Priviledge' }),
    (0, decorators_1.NoContent)({ summary: 'Challenge Deleted' }),
    (0, decorators_1.Roles)([constants_1.Role.ADMIN]),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, decorators_1.User)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], ChallengeController.prototype, "remove", null);
__decorate([
    (0, common_1.Delete)(),
    (0, decorators_1.NoContent)({ summary: 'Challenges Deleted' }),
    (0, swagger_1.ApiOperation)({ summary: 'Delete All Challenges. Requires Admin Priviledge' }),
    (0, decorators_1.Roles)([constants_1.Role.ADMIN]),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.User)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ChallengeController.prototype, "removeAll", null);
exports.ChallengeController = ChallengeController = __decorate([
    (0, common_1.Controller)('challenge'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, decorators_1.ApiException)(),
    __metadata("design:paramtypes", [challenge_service_1.ChallengeService])
], ChallengeController);
//# sourceMappingURL=challenge.controller.js.map