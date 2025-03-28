import { Injectable } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { FileService, HelperService } from 'src/common/services';
import { Comment, Post, Reaction, User } from 'src/entities';
import {
  CreateCommentDto,
  CreatePostDto,
  CreateReactionDto,
  GetCommentDto,
  GetPostDto,
  GetReactionDto,
  ListCommentDto,
  ListPostDto,
  PostQueryDto,
  UpdatePostDto,
  UpdateReactionDto,
} from './dto';

@Injectable()
export class PostService {
  constructor(
    private readonly em: EntityManager,
    private readonly hs: HelperService,
    private readonly fs: FileService,
  ) {}
  async create(user: User, dto: CreatePostDto) {
    const post = new Post(dto.title, dto.content, user);
    this.em.persist(post);
    await this.em.flush();
    return this.hs.mapEntityToDto(post, GetPostDto, { author: 'username' });
  }

  async findAll(query: PostQueryDto, userId?: number) {
    const fields = this.hs.getFieldsFromDto(Post, ListPostDto);
    console.log(fields);
    
    const baseQuery = this.hs.buildQuery(query, fields);
    const range = this.hs.buildRangeQuery(query);
    const user = userId ? { author: userId } : {};
    const posts = await this.em.find(
      Post,
      { ...this.hs.sanitizeQuery(query), ...range, ...user },
      { ...baseQuery, populate: ['author'] },
    );

    return posts
  }

  async findOne(id: number): Promise<GetPostDto> {
    const fields = this.hs.getFieldsFromDto(Post, GetPostDto);
    const post = await this.em.findOneOrFail(Post, id, {
      fields,
      populate: ['content', 'author'],
    });
    return this.hs.mapEntityToDto(post, GetPostDto, { author: 'username' });
  }

  async update(
    id: number,
    userId: number,
    dto: UpdatePostDto,
  ): Promise<GetPostDto> {
    const post = await this.em.findOneOrFail(Post, id);
    this.hs.verifyOwnership(
      post,
      userId,
      (entity, userId) => entity.author.id === userId,
    );
    this.em.assign(post, dto);
    await this.em.flush();
    return this.hs.mapEntityToDto(post, GetPostDto, { author: 'username' });
  }

  async remove(id: number, userId: number): Promise<void> {
    const post = await this.em.findOneOrFail(Post, id);
    this.hs.verifyOwnership(
      post,
      userId,
      (entity, userId) => entity.author.id === userId,
    );
    await this.em.removeAndFlush(post);
  }

  async updatePostImage(id: number, userId: number, file: Express.Multer.File) {
    const post = await this.em.findOneOrFail(Post, id);
    this.hs.verifyOwnership(
      post,
      userId,
      (entity, userId) => entity.author.id === userId,
    );
    return this.fs.upload(post, id, 'image', file);
  }

  async removePostImage(id: number, userId: number): Promise<void> {
    const post = await this.em.findOneOrFail(Post, id);
    this.hs.verifyOwnership(
      post,
      userId,
      (entity, userId) => entity.author.id === userId,
    );
    await this.fs.remove(post, post.image, 'image');
  }

  async findBySlug(slug: string): Promise<GetPostDto> {
    const post = this.em.findOneOrFail(Post, { slug });
    return this.hs.mapEntityToDto(post, GetPostDto, { author: 'username' });
  }

  async getComments(postId: string): Promise<ListCommentDto[]> {
    const comments = await this.em.find(Comment, {
      targetId: postId,
    });
    return comments.map((comment) =>
      this.hs.mapEntityToDto(comment, ListCommentDto, { user: 'username' }),
    );
  }

  async addComment(
    postId: number,
    user: User,
    dto: CreateCommentDto,
  ): Promise<GetCommentDto> {
    await this.em.findOneOrFail(Post, postId);
    const comment = new Comment(user, dto.content, postId, dto.parentId);
    this.em.persistAndFlush(comment);
    return this.hs.mapEntityToDto(comment, GetCommentDto, { user: 'username' });
  }

  async getComment(id: number): Promise<GetCommentDto> {
    const comment = this.em.findOneOrFail(Comment, { id });
    return this.hs.mapEntityToDto(comment, GetCommentDto, { user: 'username' });
  }

  async updateComment(
    id: number,
    postId: number,
    userId: number,
    content: string,
  ): Promise<GetCommentDto> {
    const comment = await this.em.findOneOrFail(Comment, {
      id,
      targetId: postId,
    });

    this.hs.verifyOwnership<Comment>(
      comment,
      userId,
      (entity, userId) => entity.user.id === userId,
    );
    this.em.assign(comment, { content });
    await this.em.flush();
    return this.hs.mapEntityToDto(comment, GetCommentDto, { user: 'username' });
  }

  async deleteComment(
    id: number,
    postId: number,
    userId: number,
  ): Promise<void> {
    const comment = await this.em.findOneOrFail(Comment, {
      id,
      targetId: postId,
    });
    this.hs.verifyOwnership<Comment>(
      comment,
      userId,
      (entity, userId) => entity.user.id === userId,
    );
    await this.em.removeAndFlush(comment);
  }

  async getReactions(postId: number): Promise<Reaction[]> {
    return this.em.find(Reaction, { targetId: postId });
  }

  async addReaction(
    postId: number,
    userId: number,
    dto: CreateReactionDto,
  ): Promise<GetReactionDto> {
    await this.em.findOneOrFail(Post, postId);
    const reaction = new Reaction(userId, postId, dto.type);
    this.em.persist(reaction);
    await this.em.flush();
    return this.hs.mapEntityToDto(reaction, GetReactionDto, {
      user: 'username',
    });
  }

  async getReaction(id: string): Promise<GetReactionDto> {
    const reaction = this.em.findOneOrFail(Reaction, id);
    return this.hs.mapEntityToDto(reaction, GetReactionDto, {
      user: 'username',
    });
  }

  async updateReaction(
    id: number,
    postId: number,
    userId: number,
    dto: UpdateReactionDto,
  ): Promise<Reaction> {
    const reaction = await this.em.findOneOrFail(Reaction, {
      id,
      targetId: postId,
    });

    this.hs.verifyOwnership<Reaction>(
      reaction,
      userId,
      (entity, userId) => entity.userId === userId,
    );
    this.em.assign(reaction, dto);
    await this.em.flush();
    return reaction;
  }

  async deleteReaction(
    id: number,
    postId: number,
    userId: number,
  ): Promise<void> {
    const reaction = await this.em.findOneOrFail(Reaction, {
      id,
      targetId: postId,
    });
    this.hs.verifyOwnership<Reaction>(
      reaction,
      userId,
      (entity, userId) => entity.userId === userId,
    );
    await this.em.removeAndFlush(reaction);
  }

  async addCommentReaction(
    commentId: string,
    userId: number,
    dto: CreateReactionDto,
  ): Promise<Reaction> {
    const comment = await this.em.findOneOrFail(Comment, commentId);
    const reaction = new Reaction(userId, commentId, dto.type);
    this.em.persist(reaction);
    await this.em.flush();
    return reaction;
  }

  async getReactionsByUser(userId: number) {
    const reactions = await this.em.find(Reaction, { userId });
    return reactions.map((reaction) =>
      this.hs.mapEntityToDto(reaction, GetReactionDto, {
        user: 'username',
      }),
    );
  }

  async getReactionsByPost(postId: number) {
    const reaction = this.em.find(Reaction, { targetId: postId });
    return this.hs.mapEntityToDto(reaction, GetReactionDto, {
      user: 'username',
    });
  }
}
