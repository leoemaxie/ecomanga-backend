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
exports.BadgeController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const decorators_1 = require("../common/decorators");
const dto_1 = require("./dto");
const badge_service_1 = require("./badge.service");
const constants_1 = require("../common/constants");
const entities_1 = require("../entities");
const dto_2 = require("../common/dto");
const utils_1 = require("../common/utils");
let BadgeController = class BadgeController {
    badgeService;
    constructor(badgeService) {
        this.badgeService = badgeService;
    }
    findAssignable(query) {
        return this.badgeService.findAssignable(query);
    }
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
    updatePicture(id, userId, file) {
        return this.badgeService.updateIcon(id, userId, file);
    }
    removePostImage(id, userId) {
        return this.badgeService.removeIcon(id, userId);
    }
    remove(id, userId) {
        return this.badgeService.remove(id, userId);
    }
    assign(id, assigneeId, userId) {
        return this.badgeService.assign(id, userId, assigneeId);
    }
    unassign(id, assigneeId, userId) {
        return this.badgeService.unassign(id, userId, assigneeId);
    }
    removeAll(userId) {
        return this.badgeService.removeAll(userId);
    }
};
exports.BadgeController = BadgeController;
__decorate([
    (0, common_1.Get)('assignable'),
    (0, decorators_1.Roles)([constants_1.Role.USER, constants_1.Role.ADMIN]),
    (0, swagger_1.ApiOperation)({ summary: 'Get all assignable badges' }),
    (0, decorators_1.ApiPaginatedResponse)(dto_1.ListBadgeDto),
    openapi.ApiResponse({ status: 200, type: [require("../entities/badge.entity").Badge] }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dto_1.BadgeQueryDto]),
    __metadata("design:returntype", void 0)
], BadgeController.prototype, "findAssignable", null);
__decorate([
    (0, common_1.Post)(),
    (0, decorators_1.Roles)([constants_1.Role.ADMIN]),
    (0, swagger_1.ApiOperation)({ summary: 'Create a badge. Requires Admin Priviledge' }),
    (0, decorators_1.ApiDataResponse)(dto_1.GetBadgeDto, { status: common_1.HttpStatus.CREATED }),
    openapi.ApiResponse({ status: 201, type: require("../entities/badge.entity").Badge }),
    __param(0, (0, decorators_1.User)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [entities_1.User, dto_1.CreateBadgeDto]),
    __metadata("design:returntype", void 0)
], BadgeController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, decorators_1.Roles)([constants_1.Role.ADMIN]),
    (0, swagger_1.ApiOperation)({ summary: 'Update a badge. Requires Admin Priviledge' }),
    (0, decorators_1.ApiDataResponse)(dto_1.GetBadgeDto),
    openapi.ApiResponse({ status: 200, type: require("../entities/badge.entity").Badge }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, decorators_1.User)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, dto_1.UpdateBadgeDto]),
    __metadata("design:returntype", void 0)
], BadgeController.prototype, "update", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, decorators_1.Roles)([constants_1.Role.ADMIN]),
    (0, swagger_1.ApiOperation)({ summary: 'Get a badge. Requires Admin Priviledge' }),
    (0, decorators_1.ApiDataResponse)(dto_1.GetBadgeDto),
    openapi.ApiResponse({ status: 200, type: require("../entities/badge.entity").Badge }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, decorators_1.User)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], BadgeController.prototype, "findOne", null);
__decorate([
    (0, common_1.Get)(),
    (0, decorators_1.Roles)([constants_1.Role.ADMIN]),
    (0, swagger_1.ApiOperation)({ summary: 'Get all badges. Requires Admin Priviledge' }),
    (0, decorators_1.ApiPaginatedResponse)(dto_1.ListBadgeDto),
    openapi.ApiResponse({ status: 200, type: [require("../entities/badge.entity").Badge] }),
    __param(0, (0, decorators_1.User)('id')),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, dto_1.BadgeQueryDto]),
    __metadata("design:returntype", void 0)
], BadgeController.prototype, "findAll", null);
__decorate([
    (0, common_1.Put)(':id/icon'),
    (0, decorators_1.Roles)([constants_1.Role.ADMIN]),
    (0, decorators_1.FileUpload)({
        summary: 'Update badge icon. Requires Admin Priviledge',
        description: 'Image (JPEG or PNG, max size: 2MB)',
    }),
    (0, decorators_1.ApiDataResponse)(dto_2.FileUploadResponseDto),
    openapi.ApiResponse({ status: 200, type: require("../common/dto/file-upload.dto").FileUploadResponseDto }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, decorators_1.User)('id')),
    __param(2, (0, common_1.UploadedFile)((0, utils_1.FileValidator)(/jpe?g|png/))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, Object]),
    __metadata("design:returntype", void 0)
], BadgeController.prototype, "updatePicture", null);
__decorate([
    (0, common_1.Delete)(':id/icon'),
    (0, decorators_1.Roles)([constants_1.Role.ADMIN]),
    (0, decorators_1.NoContent)({
        summary: 'Delete badge icon. Requires Admin Priviledge',
        description: 'Image deleted successfully',
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, decorators_1.User)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], BadgeController.prototype, "removePostImage", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, decorators_1.Roles)([constants_1.Role.ADMIN]),
    (0, swagger_1.ApiOperation)({ summary: 'Delete a badge. Requires Admin Priviledge' }),
    (0, decorators_1.NoContent)(),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, decorators_1.User)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], BadgeController.prototype, "remove", null);
__decorate([
    (0, common_1.Post)(':id/assign/:assigneeId'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, decorators_1.Roles)([constants_1.Role.ADMIN]),
    (0, swagger_1.ApiOperation)({
        summary: 'Assign a badge to a user. Requires Admin Priviledge',
    }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Param)('assigneeId', common_1.ParseIntPipe)),
    __param(2, (0, decorators_1.User)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, Number]),
    __metadata("design:returntype", void 0)
], BadgeController.prototype, "assign", null);
__decorate([
    (0, common_1.Delete)(':id/unassign/:assigneeId'),
    (0, decorators_1.Roles)([constants_1.Role.ADMIN]),
    (0, swagger_1.ApiOperation)({
        summary: 'Unassign a badge from a user. Requires Admin Priviledge',
    }),
    (0, decorators_1.NoContent)(),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Param)('assigneeId', common_1.ParseIntPipe)),
    __param(2, (0, decorators_1.User)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, Number]),
    __metadata("design:returntype", void 0)
], BadgeController.prototype, "unassign", null);
__decorate([
    (0, common_1.Delete)(),
    (0, decorators_1.Roles)([constants_1.Role.ADMIN]),
    (0, swagger_1.ApiOperation)({ summary: 'Delete all badges. Requires Admin Priviledge' }),
    (0, decorators_1.NoContent)(),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.User)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], BadgeController.prototype, "removeAll", null);
exports.BadgeController = BadgeController = __decorate([
    (0, common_1.Controller)('badge'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, decorators_1.ApiException)(),
    __metadata("design:paramtypes", [badge_service_1.BadgeService])
], BadgeController);
//# sourceMappingURL=badge.controller.js.map