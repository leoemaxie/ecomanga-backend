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
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostService = void 0;
const common_1 = require("@nestjs/common");
const postgresql_1 = require("@mikro-orm/postgresql");
const services_1 = require("../common/services");
const entities_1 = require("../entities");
const dto_1 = require("./dto");
let PostService = class PostService {
    em;
    hs;
    constructor(em, hs) {
        this.em = em;
        this.hs = hs;
    }
    async create(user, dto) {
        const post = new entities_1.Post(dto.title, dto.content, user);
        this.em.persist(post);
        await this.em.flush();
        return post;
    }
    async findAll(req, query, userId) {
        const fields = this.hs.mapDtoToFields(entities_1.Post, dto_1.ListPostDto);
        const posts = await this.em.find(entities_1.Post, {}, {
            fields,
            populate: ['author.username'],
        });
        return posts;
    }
    async findOne(id) {
        const fields = this.hs.mapDtoToFields(entities_1.Post, dto_1.GetPostDto);
        const post = await this.em.findOne(entities_1.Post, id, {
            fields,
            populate: ['content', 'author.username'],
        });
        if (!post)
            throw new common_1.NotFoundException('Post not found');
        return this.hs.mapEntityToDto(post, dto_1.GetPostDto, { author: 'username' });
    }
    async update(id, userId, dto) {
        const post = await this.em.findOne(entities_1.Post, id);
        this.hs.verifyOwnership(post, userId, (entity, userId) => entity.author.id === userId);
        this.em.assign(post, dto);
        await this.em.flush();
        return post;
    }
    async remove(id, userId) {
        const post = await this.em.findOne(entities_1.Post, id);
        this.hs.verifyOwnership(post, userId, (entity, userId) => entity.author.id === userId);
        await this.em.removeAndFlush(post);
    }
    async findBySlug(slug) {
        return this.em.findOne(entities_1.Post, { slug });
    }
    async getComments(postId) {
        const [comments, count] = await this.em.findAndCount(entities_1.Comment, {
            targetId: postId,
        });
        return comments;
    }
    async addComment(postId, user, dto) {
        const post = await this.em.findOne(entities_1.Post, postId);
        if (!post)
            throw new common_1.NotFoundException('Post not found');
        const comment = new entities_1.Comment(user, dto.content, postId, dto.parentId);
        this.em.persistAndFlush(comment);
        return comment;
    }
    async getComment(id) {
        return this.em.findOne(entities_1.Comment, { id });
    }
    async updateComment(id, postId, userId, content) {
        const comment = await this.em.findOne(entities_1.Comment, { id, targetId: postId });
        this.hs.verifyOwnership(comment, userId, (entity, userId) => entity.user.id === userId);
        this.em.assign(comment, { content });
        await this.em.flush();
        return comment;
    }
    async deleteComment(id, postId, userId) {
        const comment = await this.em.findOne(entities_1.Comment, { id, targetId: postId });
        this.hs.verifyOwnership(comment, userId, (entity, userId) => entity.user.id === userId);
        await this.em.removeAndFlush(comment);
    }
    async getReactions(postId) {
        return this.em.find(entities_1.Reaction, { targetId: postId });
    }
    async addReaction(postId, userId, dto) {
        const post = await this.em.findOne(entities_1.Post, postId);
        if (!post)
            throw new common_1.NotFoundException('Post not found');
        const reaction = new entities_1.Reaction(userId, postId, dto.type);
        this.em.persist(reaction);
        await this.em.flush();
        return reaction;
    }
    async getReaction(id) {
        return this.em.findOne(entities_1.Reaction, id);
    }
    async updateReaction(id, postId, userId, dto) {
        const reaction = await this.em.findOne(entities_1.Reaction, { id, targetId: postId });
        this.hs.verifyOwnership(reaction, userId, (entity, userId) => entity.userId === userId);
        this.em.assign(reaction, dto);
        await this.em.flush();
        return reaction;
    }
    async deleteReaction(id, postId, userId) {
        const reaction = await this.em.findOne(entities_1.Reaction, { id, targetId: postId });
        this.hs.verifyOwnership(reaction, userId, (entity, userId) => entity.userId === userId);
        await this.em.removeAndFlush(reaction);
    }
    async addCommentReaction(commentId, userId, dto) {
        const comment = await this.em.findOne(entities_1.Comment, commentId);
        if (!comment)
            throw new common_1.NotFoundException('Comment not found');
        const reaction = new entities_1.Reaction(userId, commentId, dto.type);
        this.em.persist(reaction);
        await this.em.flush();
        return reaction;
    }
    async getReactionsByUser(userId) {
        return this.em.find(entities_1.Reaction, { userId });
    }
    async getReactionsByPost(postId) {
        return this.em.find(entities_1.Reaction, { targetId: postId });
    }
};
exports.PostService = PostService;
exports.PostService = PostService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager,
        services_1.HelperService])
], PostService);
//# sourceMappingURL=post.service.js.map