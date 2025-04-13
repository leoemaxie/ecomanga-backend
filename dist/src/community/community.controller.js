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
exports.CommunityController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const decorators_1 = require("../common/decorators");
const dto_1 = require("./dto");
const entities_1 = require("../entities");
const community_service_1 = require("./community.service");
const dto_2 = require("../user/dto");
const dto_3 = require("../common/dto");
const utils_1 = require("../common/utils");
let CommunityController = class CommunityController {
    communityService;
    constructor(communityService) {
        this.communityService = communityService;
    }
    create(user, createCommunityDto) {
        return this.communityService.create(createCommunityDto, user);
    }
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
    updatePicture(id, userId, file) {
        return this.communityService.updateImage(id, userId, file);
    }
    removePostImage(id, userId) {
        return this.communityService.removeImage(id, userId);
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
};
exports.CommunityController = CommunityController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create a community' }),
    (0, decorators_1.ApiDataResponse)(dto_1.GetCommunityDto, { status: common_1.HttpStatus.CREATED }),
    openapi.ApiResponse({ status: 201, type: require("../entities/community.entity").Community }),
    __param(0, (0, decorators_1.User)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [entities_1.User,
        dto_1.CreateCommunityDto]),
    __metadata("design:returntype", void 0)
], CommunityController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get all communities' }),
    (0, decorators_1.ApiPaginatedResponse)(dto_1.GetCommunityDto),
    openapi.ApiResponse({ status: 200, type: [require("../entities/community.entity").Community] }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dto_1.CommunityQueryDto]),
    __metadata("design:returntype", void 0)
], CommunityController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get a community' }),
    (0, decorators_1.ApiDataResponse)(dto_1.GetCommunityDto),
    openapi.ApiResponse({ status: 200, type: require("../entities/community.entity").Community }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], CommunityController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Update a community' }),
    (0, decorators_1.ApiDataResponse)(dto_1.GetCommunityDto),
    openapi.ApiResponse({ status: 200, type: require("../entities/community.entity").Community }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, decorators_1.User)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, dto_1.UpdateCommunityDto]),
    __metadata("design:returntype", void 0)
], CommunityController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete a community' }),
    (0, decorators_1.NoContent)({
        summary: 'Delete a community',
        description: 'Community deleted successfully',
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, decorators_1.User)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], CommunityController.prototype, "remove", null);
__decorate([
    (0, common_1.Delete)(),
    (0, swagger_1.ApiOperation)({ summary: 'Delete all communities' }),
    (0, decorators_1.NoContent)({
        summary: 'Delete all communities',
        description: 'Communities deleted successfully',
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.User)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], CommunityController.prototype, "removeAll", null);
__decorate([
    (0, common_1.Put)(':id/image'),
    (0, decorators_1.FileUpload)({
        summary: 'Update a community image',
        description: 'Image (JPEG or PNG, max size: 2MB)',
    }),
    (0, decorators_1.ApiDataResponse)(dto_3.FileUploadResponseDto),
    openapi.ApiResponse({ status: 200, type: require("../common/dto/file-upload.dto").FileUploadResponseDto }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, decorators_1.User)('id')),
    __param(2, (0, common_1.UploadedFile)((0, utils_1.FileValidator)(/jpe?g|png/))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, Object]),
    __metadata("design:returntype", void 0)
], CommunityController.prototype, "updatePicture", null);
__decorate([
    (0, common_1.Delete)(':id/image'),
    (0, decorators_1.NoContent)({
        summary: 'Delete the community image',
        description: 'Image deleted successfully',
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, decorators_1.User)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], CommunityController.prototype, "removePostImage", null);
__decorate([
    (0, common_1.Post)(':id/join'),
    (0, swagger_1.ApiOperation)({ summary: 'Join a community' }),
    (0, decorators_1.ApiDataResponse)(dto_1.GetCommunityDto),
    openapi.ApiResponse({ status: 201, type: require("../entities/community.entity").Community }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, decorators_1.User)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, entities_1.User]),
    __metadata("design:returntype", void 0)
], CommunityController.prototype, "join", null);
__decorate([
    (0, common_1.Delete)(':id/leave'),
    (0, swagger_1.ApiOperation)({ summary: 'Leave a community' }),
    (0, decorators_1.NoContent)({
        summary: 'Leave a community',
        description: 'Left community successfully',
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, decorators_1.User)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, entities_1.User]),
    __metadata("design:returntype", void 0)
], CommunityController.prototype, "leave", null);
__decorate([
    (0, common_1.Get)(':id/members'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all members of a community' }),
    (0, decorators_1.ApiDataResponse)(dto_2.GetUserDto),
    openapi.ApiResponse({ status: 200, type: [require("../entities/user.entity").User] }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], CommunityController.prototype, "getMembers", null);
__decorate([
    (0, common_1.Get)(':id/members/:userId'),
    (0, swagger_1.ApiOperation)({ summary: 'Get a member of a community' }),
    (0, decorators_1.ApiDataResponse)(dto_2.GetUserDto),
    openapi.ApiResponse({ status: 200, type: require("../entities/user.entity").User }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Param)('userId', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], CommunityController.prototype, "getMember", null);
exports.CommunityController = CommunityController = __decorate([
    (0, common_1.Controller)('community'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, decorators_1.ApiException)(),
    __metadata("design:paramtypes", [community_service_1.CommunityService])
], CommunityController);
//# sourceMappingURL=community.controller.js.map