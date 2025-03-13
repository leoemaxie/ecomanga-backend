"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PostController", {
    enumerable: true,
    get: function() {
        return PostController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../common/decorators");
const _dto = require("./dto");
const _entities = require("../entities");
const _postservice = require("./post.service");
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
let PostController = class PostController {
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
    constructor(postService){
        this.postService = postService;
    }
};
_ts_decorate([
    (0, _common.Post)(),
    (0, _swagger.ApiOperation)({
        summary: 'Create a new post'
    }),
    (0, _decorators.ApiDataResponse)(_dto.GetPostDto),
    _ts_param(0, (0, _decorators.User)()),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _entities.User === "undefined" ? Object : _entities.User,
        typeof _dto.CreatePostDto === "undefined" ? Object : _dto.CreatePostDto
    ]),
    _ts_metadata("design:returntype", void 0)
], PostController.prototype, "create", null);
_ts_decorate([
    (0, _common.Get)(),
    (0, _swagger.ApiOperation)({
        summary: 'Get all posts'
    }),
    (0, _decorators.ApiPaginatedResponse)(_dto.ListPostDto),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.PostQueryDto === "undefined" ? Object : _dto.PostQueryDto
    ]),
    _ts_metadata("design:returntype", void 0)
], PostController.prototype, "findAll", null);
_ts_decorate([
    (0, _common.Get)(':id'),
    (0, _swagger.ApiOperation)({
        summary: 'Get a post by id'
    }),
    (0, _decorators.ApiDataResponse)(_dto.GetPostDto),
    _ts_param(0, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], PostController.prototype, "findOne", null);
_ts_decorate([
    (0, _common.Patch)(':id'),
    (0, _swagger.ApiOperation)({
        summary: 'Update a post by id'
    }),
    (0, _decorators.ApiDataResponse)(_dto.GetPostDto),
    _ts_param(0, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_param(1, (0, _decorators.User)('id')),
    _ts_param(2, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        Number,
        typeof _dto.UpdatePostDto === "undefined" ? Object : _dto.UpdatePostDto
    ]),
    _ts_metadata("design:returntype", void 0)
], PostController.prototype, "update", null);
_ts_decorate([
    (0, _common.Delete)(':id'),
    (0, _decorators.NoContent)({
        summary: 'Delete a post by id',
        description: 'Post deleted successfully'
    }),
    _ts_param(0, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_param(1, (0, _decorators.User)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], PostController.prototype, "remove", null);
_ts_decorate([
    (0, _common.Get)('slug/:slug'),
    (0, _swagger.ApiOperation)({
        summary: 'Get a post by slug'
    }),
    (0, _decorators.ApiDataResponse)(_dto.GetPostDto),
    _ts_param(0, (0, _common.Param)('slug')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", void 0)
], PostController.prototype, "findBySlug", null);
_ts_decorate([
    (0, _common.Post)(':id/comments'),
    (0, _swagger.ApiOperation)({
        summary: 'Comment on a post'
    }),
    (0, _decorators.ApiDataResponse)(_dto.GetCommentDto),
    _ts_param(0, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_param(1, (0, _decorators.User)()),
    _ts_param(2, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        typeof _entities.User === "undefined" ? Object : _entities.User,
        typeof _dto.CreateCommentDto === "undefined" ? Object : _dto.CreateCommentDto
    ]),
    _ts_metadata("design:returntype", void 0)
], PostController.prototype, "comment", null);
_ts_decorate([
    (0, _common.Get)(':id/comments'),
    (0, _swagger.ApiOperation)({
        summary: 'Get comments on a post'
    }),
    (0, _decorators.ApiPaginatedResponse)(_dto.ListCommentDto),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", void 0)
], PostController.prototype, "getComments", null);
_ts_decorate([
    (0, _common.Delete)(':id/comments/:commentId'),
    (0, _decorators.NoContent)({
        summary: 'Remove a comment from a post',
        description: 'Comment removed successfully'
    }),
    _ts_param(0, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_param(1, (0, _common.Param)('commentId', _common.ParseIntPipe)),
    _ts_param(2, (0, _decorators.User)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        Number,
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], PostController.prototype, "removeComment", null);
_ts_decorate([
    (0, _common.Post)(':id/reactions'),
    (0, _swagger.ApiOperation)({
        summary: 'React to a post'
    }),
    (0, _decorators.ApiDataResponse)(_dto.GetReactionDto),
    _ts_param(0, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_param(1, (0, _decorators.User)('id')),
    _ts_param(2, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        Number,
        typeof _dto.CreateReactionDto === "undefined" ? Object : _dto.CreateReactionDto
    ]),
    _ts_metadata("design:returntype", void 0)
], PostController.prototype, "react", null);
_ts_decorate([
    (0, _common.Get)(':id/reactions'),
    (0, _swagger.ApiOperation)({
        summary: 'Get reactions on a post'
    }),
    (0, _decorators.ApiPaginatedResponse)(_dto.ListReactionDto),
    _ts_param(0, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], PostController.prototype, "getReactions", null);
_ts_decorate([
    (0, _common.Delete)(':id/reactions/:reactionId'),
    (0, _decorators.NoContent)({
        summary: 'Remove a reaction from a post',
        description: 'Reaction removed successfully'
    }),
    _ts_param(0, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_param(1, (0, _common.Param)('reactionId', _common.ParseIntPipe)),
    _ts_param(2, (0, _decorators.User)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        Number,
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], PostController.prototype, "removeReaction", null);
PostController = _ts_decorate([
    (0, _common.Controller)('post'),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.ApiException)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _postservice.PostService === "undefined" ? Object : _postservice.PostService
    ])
], PostController);

//# sourceMappingURL=post.controller.js.map