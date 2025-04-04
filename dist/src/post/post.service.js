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
    fs;
    constructor(em, hs, fs) {
        this.em = em;
        this.hs = hs;
        this.fs = fs;
    }
    async create(user, dto) {
        const post = new entities_1.Post(dto.title, dto.content, user);
        this.em.persist(post);
        await this.em.flush();
        return this.hs.mapEntityToDto(post, dto_1.GetPostDto, { author: 'username' });
    }
    async findAll(query, userId) {
        const fields = this.hs.getFieldsFromDto(entities_1.Post, dto_1.ListPostDto);
        console.log(fields);
        const baseQuery = this.hs.buildQuery(query, fields);
        const range = this.hs.buildRangeQuery(query);
        const user = userId ? { author: userId } : {};
        const posts = await this.em.find(entities_1.Post, { ...this.hs.sanitizeQuery(query), ...range, ...user }, { ...baseQuery, populate: ['author'] });
        return posts;
    }
    async findOne(id) {
        const fields = this.hs.getFieldsFromDto(entities_1.Post, dto_1.GetPostDto);
        const post = await this.em.findOneOrFail(entities_1.Post, id, {
            fields,
            populate: ['content', 'author'],
        });
        return this.hs.mapEntityToDto(post, dto_1.GetPostDto, { author: 'username' });
    }
    async update(id, userId, dto) {
        const post = await this.em.findOneOrFail(entities_1.Post, id);
        this.hs.verifyOwnership(post, userId, (entity, userId) => entity.author.id === userId);
        this.em.assign(post, dto);
        await this.em.flush();
        return this.hs.mapEntityToDto(post, dto_1.GetPostDto, { author: 'username' });
    }
    async remove(id, userId) {
        const post = await this.em.findOneOrFail(entities_1.Post, id);
        this.hs.verifyOwnership(post, userId, (entity, userId) => entity.author.id === userId);
        await this.em.removeAndFlush(post);
    }
    async updatePostImage(id, userId, file) {
        const post = await this.em.findOneOrFail(entities_1.Post, id);
        this.hs.verifyOwnership(post, userId, (entity, userId) => entity.author.id === userId);
        return this.fs.upload(post, id, 'image', file);
    }
    async removePostImage(id, userId) {
        const post = await this.em.findOneOrFail(entities_1.Post, id);
        this.hs.verifyOwnership(post, userId, (entity, userId) => entity.author.id === userId);
        await this.fs.remove(post, post.image, 'image');
    }
    async findBySlug(slug) {
        const post = this.em.findOneOrFail(entities_1.Post, { slug });
        return this.hs.mapEntityToDto(post, dto_1.GetPostDto, { author: 'username' });
    }
    async getComments(postId) {
        const comments = await this.em.find(entities_1.Comment, {
            targetId: postId,
        });
        return comments.map((comment) => this.hs.mapEntityToDto(comment, dto_1.ListCommentDto, { user: 'username' }));
    }
    async addComment(postId, user, dto) {
        await this.em.findOneOrFail(entities_1.Post, postId);
        const comment = new entities_1.Comment(user, dto.content, postId, dto.parentId);
        this.em.persistAndFlush(comment);
        return this.hs.mapEntityToDto(comment, dto_1.GetCommentDto, { user: 'username' });
    }
    async getComment(id) {
        const comment = this.em.findOneOrFail(entities_1.Comment, { id });
        return this.hs.mapEntityToDto(comment, dto_1.GetCommentDto, { user: 'username' });
    }
    async updateComment(id, postId, userId, content) {
        const comment = await this.em.findOneOrFail(entities_1.Comment, {
            id,
            targetId: postId,
        });
        this.hs.verifyOwnership(comment, userId, (entity, userId) => entity.user.id === userId);
        this.em.assign(comment, { content });
        await this.em.flush();
        return this.hs.mapEntityToDto(comment, dto_1.GetCommentDto, { user: 'username' });
    }
    async deleteComment(id, postId, userId) {
        const comment = await this.em.findOneOrFail(entities_1.Comment, {
            id,
            targetId: postId,
        });
        this.hs.verifyOwnership(comment, userId, (entity, userId) => entity.user.id === userId);
        await this.em.removeAndFlush(comment);
    }
    async getReactions(postId) {
        return this.em.find(entities_1.Reaction, { targetId: postId });
    }
    async addReaction(postId, userId, dto) {
        await this.em.findOneOrFail(entities_1.Post, postId);
        const reaction = new entities_1.Reaction(userId, postId, dto.type);
        this.em.persist(reaction);
        await this.em.flush();
        return this.hs.mapEntityToDto(reaction, dto_1.GetReactionDto, {
            user: 'username',
        });
    }
    async getReaction(id) {
        const reaction = this.em.findOneOrFail(entities_1.Reaction, id);
        return this.hs.mapEntityToDto(reaction, dto_1.GetReactionDto, {
            user: 'username',
        });
    }
    async updateReaction(id, postId, userId, dto) {
        const reaction = await this.em.findOneOrFail(entities_1.Reaction, {
            id,
            targetId: postId,
        });
        this.hs.verifyOwnership(reaction, userId, (entity, userId) => entity.userId === userId);
        this.em.assign(reaction, dto);
        await this.em.flush();
        return reaction;
    }
    async deleteReaction(id, postId, userId) {
        const reaction = await this.em.findOneOrFail(entities_1.Reaction, {
            id,
            targetId: postId,
        });
        this.hs.verifyOwnership(reaction, userId, (entity, userId) => entity.userId === userId);
        await this.em.removeAndFlush(reaction);
    }
    async addCommentReaction(commentId, userId, dto) {
        const comment = await this.em.findOneOrFail(entities_1.Comment, commentId);
        const reaction = new entities_1.Reaction(userId, commentId, dto.type);
        this.em.persist(reaction);
        await this.em.flush();
        return reaction;
    }
    async getReactionsByUser(userId) {
        const reactions = await this.em.find(entities_1.Reaction, { userId });
        return reactions.map((reaction) => this.hs.mapEntityToDto(reaction, dto_1.GetReactionDto, {
            user: 'username',
        }));
    }
    async getReactionsByPost(postId) {
        const reaction = this.em.find(entities_1.Reaction, { targetId: postId });
        return this.hs.mapEntityToDto(reaction, dto_1.GetReactionDto, {
            user: 'username',
        });
    }
};
exports.PostService = PostService;
exports.PostService = PostService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager,
        services_1.HelperService,
        services_1.FileService])
], PostService);
//# sourceMappingURL=post.service.js.map