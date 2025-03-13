"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PostService", {
    enumerable: true,
    get: function() {
        return PostService;
    }
});
const _common = require("@nestjs/common");
const _postgresql = require("@mikro-orm/postgresql");
const _services = require("../common/services");
const _entities = require("../entities");
const _dto = require("./dto");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
let PostService = class PostService {
    async create(user, dto) {
        const post = new _entities.Post(dto.title, dto.content, user);
        this.em.persist(post);
        await this.em.flush();
        return this.hs.mapEntityToDto(post, _dto.GetPostDto, {
            author: 'username'
        });
    }
    async findAll(query, userId) {
        const fields = this.hs.getFieldsFromDto(_entities.Post, _dto.ListPostDto);
        const posts = await this.em.find(_entities.Post, {}, {
            fields,
            populate: [
                'author'
            ]
        });
        return posts.map((post)=>this.hs.mapEntityToDto(post, _dto.ListPostDto, {
                author: 'username'
            }));
    }
    async findOne(id) {
        const fields = this.hs.getFieldsFromDto(_entities.Post, _dto.GetPostDto);
        const post = await this.em.findOneOrFail(_entities.Post, id, {
            fields,
            populate: [
                'content',
                'author'
            ]
        });
        return this.hs.mapEntityToDto(post, _dto.GetPostDto, {
            author: 'username'
        });
    }
    async update(id, userId, dto) {
        const post = await this.em.findOneOrFail(_entities.Post, id);
        this.hs.verifyOwnership(post, userId, (entity, userId)=>entity.author.id === userId);
        this.em.assign(post, dto);
        await this.em.flush();
        return this.hs.mapEntityToDto(post, _dto.GetPostDto, {
            author: 'username'
        });
    }
    async remove(id, userId) {
        const post = await this.em.findOneOrFail(_entities.Post, id);
        this.hs.verifyOwnership(post, userId, (entity, userId)=>entity.author.id === userId);
        await this.em.removeAndFlush(post);
    }
    async findBySlug(slug) {
        const post = this.em.findOneOrFail(_entities.Post, {
            slug
        });
        return this.hs.mapEntityToDto(post, _dto.GetPostDto, {
            author: 'username'
        });
    }
    async getComments(postId) {
        const comments = await this.em.find(_entities.Comment, {
            targetId: postId
        });
        return comments.map((comment)=>this.hs.mapEntityToDto(comment, _dto.ListCommentDto, {
                user: 'username'
            }));
    }
    async addComment(postId, user, dto) {
        await this.em.findOneOrFail(_entities.Post, postId);
        const comment = new _entities.Comment(user, dto.content, postId, dto.parentId);
        this.em.persistAndFlush(comment);
        return this.hs.mapEntityToDto(comment, _dto.GetCommentDto, {
            user: 'username'
        });
    }
    async getComment(id) {
        const comment = this.em.findOneOrFail(_entities.Comment, {
            id
        });
        return this.hs.mapEntityToDto(comment, _dto.GetCommentDto, {
            user: 'username'
        });
    }
    async updateComment(id, postId, userId, content) {
        const comment = await this.em.findOneOrFail(_entities.Comment, {
            id,
            targetId: postId
        });
        this.hs.verifyOwnership(comment, userId, (entity, userId)=>entity.user.id === userId);
        this.em.assign(comment, {
            content
        });
        await this.em.flush();
        return this.hs.mapEntityToDto(comment, _dto.GetCommentDto, {
            user: 'username'
        });
    }
    async deleteComment(id, postId, userId) {
        const comment = await this.em.findOneOrFail(_entities.Comment, {
            id,
            targetId: postId
        });
        this.hs.verifyOwnership(comment, userId, (entity, userId)=>entity.user.id === userId);
        await this.em.removeAndFlush(comment);
    }
    async getReactions(postId) {
        return this.em.find(_entities.Reaction, {
            targetId: postId
        });
    }
    async addReaction(postId, userId, dto) {
        await this.em.findOneOrFail(_entities.Post, postId);
        const reaction = new _entities.Reaction(userId, postId, dto.type);
        this.em.persist(reaction);
        await this.em.flush();
        return this.hs.mapEntityToDto(reaction, _dto.GetReactionDto, {
            user: 'username'
        });
    }
    async getReaction(id) {
        const reaction = this.em.findOneOrFail(_entities.Reaction, id);
        return this.hs.mapEntityToDto(reaction, _dto.GetReactionDto, {
            user: 'username'
        });
    }
    async updateReaction(id, postId, userId, dto) {
        const reaction = await this.em.findOneOrFail(_entities.Reaction, {
            id,
            targetId: postId
        });
        this.hs.verifyOwnership(reaction, userId, (entity, userId)=>entity.userId === userId);
        this.em.assign(reaction, dto);
        await this.em.flush();
        return reaction;
    }
    async deleteReaction(id, postId, userId) {
        const reaction = await this.em.findOneOrFail(_entities.Reaction, {
            id,
            targetId: postId
        });
        this.hs.verifyOwnership(reaction, userId, (entity, userId)=>entity.userId === userId);
        await this.em.removeAndFlush(reaction);
    }
    async addCommentReaction(commentId, userId, dto) {
        const comment = await this.em.findOneOrFail(_entities.Comment, commentId);
        const reaction = new _entities.Reaction(userId, commentId, dto.type);
        this.em.persist(reaction);
        await this.em.flush();
        return reaction;
    }
    async getReactionsByUser(userId) {
        const reactions = await this.em.find(_entities.Reaction, {
            userId
        });
        return reactions.map((reaction)=>this.hs.mapEntityToDto(reaction, _dto.GetReactionDto, {
                user: 'username'
            }));
    }
    async getReactionsByPost(postId) {
        const reaction = this.em.find(_entities.Reaction, {
            targetId: postId
        });
        return this.hs.mapEntityToDto(reaction, _dto.GetReactionDto, {
            user: 'username'
        });
    }
    constructor(em, hs){
        this.em = em;
        this.hs = hs;
    }
};
PostService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _postgresql.EntityManager === "undefined" ? Object : _postgresql.EntityManager,
        typeof _services.HelperService === "undefined" ? Object : _services.HelperService
    ])
], PostService);

//# sourceMappingURL=post.service.js.map