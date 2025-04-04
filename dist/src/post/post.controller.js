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
exports.PostController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const decorators_1 = require("../common/decorators");
const dto_1 = require("./dto");
const entities_1 = require("../entities");
const post_service_1 = require("./post.service");
const dto_2 = require("../common/dto");
const utils_1 = require("../common/utils");
let PostController = class PostController {
    postService;
    constructor(postService) {
        this.postService = postService;
    }
    create(user, createPostDto) {
        return this.postService.create(user, createPostDto);
    }
    findAll(query) {
        return this.postService.findAll(query);
    }
    findOne(id) {
        return this.postService.findOne(id);
    }
    update(id, userId, updatePostDto) {
        return this.postService.update(id, userId, updatePostDto);
    }
    remove(id, userId) {
        return this.postService.remove(id, userId);
    }
    findBySlug(slug) {
        return this.postService.findBySlug(slug);
    }
    updatePicture(id, userId, file) {
        return this.postService.updatePostImage(id, userId, file);
    }
    removePostImage(id, userId) {
        return this.postService.removePostImage(id, userId);
    }
    comment(id, user, createCommentDto) {
        return this.postService.addComment(id, user, createCommentDto);
    }
    getComments(id) {
        return this.postService.getComments(id);
    }
    removeComment(id, commentId, userId) {
        return this.postService.deleteComment(id, commentId, userId);
    }
    react(id, userId, reaction) {
        return this.postService.addReaction(id, userId, reaction);
    }
    getReactions(id) {
        return this.postService.getReactions(id);
    }
    removeReaction(id, reactionId, userId) {
        return this.postService.deleteReaction(id, reactionId, userId);
    }
};
exports.PostController = PostController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new post' }),
    (0, decorators_1.ApiDataResponse)(dto_1.GetPostDto, { status: common_1.HttpStatus.CREATED }),
    openapi.ApiResponse({ status: 201, type: require("./dto/post/get-post.dto").GetPostDto }),
    __param(0, (0, decorators_1.User)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [entities_1.User, dto_1.CreatePostDto]),
    __metadata("design:returntype", void 0)
], PostController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get all posts' }),
    (0, decorators_1.ApiPaginatedResponse)(dto_1.ListPostDto),
    openapi.ApiResponse({ status: 200, type: [Object] }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dto_1.PostQueryDto]),
    __metadata("design:returntype", void 0)
], PostController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get a post by id' }),
    (0, decorators_1.ApiDataResponse)(dto_1.GetPostDto),
    openapi.ApiResponse({ status: 200, type: require("./dto/post/get-post.dto").GetPostDto }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], PostController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Update a post by id' }),
    (0, decorators_1.ApiDataResponse)(dto_1.GetPostDto),
    openapi.ApiResponse({ status: 200, type: require("./dto/post/get-post.dto").GetPostDto }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, decorators_1.User)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, dto_1.UpdatePostDto]),
    __metadata("design:returntype", void 0)
], PostController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, decorators_1.NoContent)({
        summary: 'Delete a post by id',
        description: 'Post deleted successfully',
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, decorators_1.User)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], PostController.prototype, "remove", null);
__decorate([
    (0, common_1.Get)('slug/:slug'),
    (0, swagger_1.ApiOperation)({ summary: 'Get a post by slug' }),
    (0, decorators_1.ApiDataResponse)(dto_1.GetPostDto),
    openapi.ApiResponse({ status: 200, type: require("./dto/post/get-post.dto").GetPostDto }),
    __param(0, (0, common_1.Param)('slug')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PostController.prototype, "findBySlug", null);
__decorate([
    (0, common_1.Put)(':id/image'),
    (0, decorators_1.FileUpload)({
        summary: 'Update a post image',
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
], PostController.prototype, "updatePicture", null);
__decorate([
    (0, common_1.Delete)(':id/image'),
    (0, decorators_1.NoContent)({
        summary: 'Delete a post image',
        description: 'Image deleted successfully',
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, decorators_1.User)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], PostController.prototype, "removePostImage", null);
__decorate([
    (0, common_1.Post)(':id/comments'),
    (0, swagger_1.ApiOperation)({ summary: 'Comment on a post' }),
    (0, decorators_1.ApiDataResponse)(dto_1.GetCommentDto),
    openapi.ApiResponse({ status: 201, type: require("./dto/comment/get-comment.dto").GetCommentDto }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, decorators_1.User)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, entities_1.User,
        dto_1.CreateCommentDto]),
    __metadata("design:returntype", void 0)
], PostController.prototype, "comment", null);
__decorate([
    (0, common_1.Get)(':id/comments'),
    (0, swagger_1.ApiOperation)({ summary: 'Get comments on a post' }),
    (0, decorators_1.ApiPaginatedResponse)(dto_1.ListCommentDto),
    openapi.ApiResponse({ status: 200, type: [require("./dto/comment/list-comment.dto").ListCommentDto] }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PostController.prototype, "getComments", null);
__decorate([
    (0, common_1.Delete)(':id/comments/:commentId'),
    (0, decorators_1.NoContent)({
        summary: 'Remove a comment from a post',
        description: 'Comment removed successfully',
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Param)('commentId', common_1.ParseIntPipe)),
    __param(2, (0, decorators_1.User)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, Number]),
    __metadata("design:returntype", void 0)
], PostController.prototype, "removeComment", null);
__decorate([
    (0, common_1.Post)(':id/reactions'),
    (0, swagger_1.ApiOperation)({ summary: 'React to a post' }),
    (0, decorators_1.ApiDataResponse)(dto_1.GetReactionDto),
    openapi.ApiResponse({ status: 201, type: require("./dto/reaction/get-reaction.dto").GetReactionDto }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, decorators_1.User)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, dto_1.CreateReactionDto]),
    __metadata("design:returntype", void 0)
], PostController.prototype, "react", null);
__decorate([
    (0, common_1.Get)(':id/reactions'),
    (0, swagger_1.ApiOperation)({ summary: 'Get reactions on a post' }),
    (0, decorators_1.ApiPaginatedResponse)(dto_1.ListReactionDto),
    openapi.ApiResponse({ status: 200, type: [require("../entities/reaction.entity").Reaction] }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], PostController.prototype, "getReactions", null);
__decorate([
    (0, common_1.Delete)(':id/reactions/:reactionId'),
    (0, decorators_1.NoContent)({
        summary: 'Remove a reaction from a post',
        description: 'Reaction removed successfully',
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Param)('reactionId', common_1.ParseIntPipe)),
    __param(2, (0, decorators_1.User)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, Number]),
    __metadata("design:returntype", void 0)
], PostController.prototype, "removeReaction", null);
exports.PostController = PostController = __decorate([
    (0, common_1.Controller)('post'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, decorators_1.ApiException)(),
    __metadata("design:paramtypes", [post_service_1.PostService])
], PostController);
//# sourceMappingURL=post.controller.js.map