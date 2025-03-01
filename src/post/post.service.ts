import { Injectable, NotFoundException } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { HelperService } from 'src/common/services';
import { Comment, Post, Reaction, User } from 'src/entities';
import {
  CreateCommentDto,
  CreatePostDto,
  CreateReactionDto,
  UpdatePostDto,
  UpdateReactionDto,
} from './dto';

@Injectable()
export class PostService {
  constructor(
    private readonly em: EntityManager,
    private readonly hs: HelperService,
  ) {}
  async create(user: User, dto: CreatePostDto): Promise<Post> {
    const post = new Post(dto.title, dto.content, user);
    this.em.persist(post);
    await this.em.flush();
    return post;
  }

  async findAll(): Promise<Post[]> {
    return this.em.find(Post, {});
  }

  async findOne(id: number): Promise<Post> {
    return this.em.findOne(Post, id);
  }

  async update(id: number, userId: string, dto: UpdatePostDto): Promise<Post> {
    const post = await this.hs.verifyOwnership<Post>(
      this.em,
      Post,
      id,
      userId,
      (entity, userId) => entity.author.userId === userId,
    );
    this.em.assign(post, dto);
    await this.em.flush();
    return post;
  }

  async remove(id: number, userId: string): Promise<void> {
    const post = await this.hs.verifyOwnership<Post>(
      this.em,
      Post,
      id,
      userId,
      (entity, userId) => entity.author.userId === userId,
    );
    await this.em.removeAndFlush(post);
  }

  async findBySlug(slug: string): Promise<Post> {
    return this.em.findOne(Post, { slug });
  }

  async getComments(postId: string): Promise<Comment[]> {
    const [comments, count] = await this.em.findAndCount(Comment, {
      targetId: postId,
    });
    return comments;
  }

  async addComment(
    postId: number,
    user: User,
    dto: CreateCommentDto,
  ): Promise<Comment> {
    const post = await this.em.findOne(Post, postId);

    if (!post) throw new NotFoundException('Post not found');
    const comment = new Comment(user, dto.content, postId, dto.parentId);
    this.em.persist(comment);
    await this.em.flush();
    return comment;
  }

  async getComment(id: string): Promise<Comment> {
    return this.em.findOne(Comment, { id });
  }

  async updateComment(
    id: string,
    userId: string,
    content: string,
  ): Promise<Comment> {
    const comment = await this.hs.verifyOwnership<Comment>(
      this.em,
      Comment,
      id,
      userId,
      (entity, userId) => entity.user.userId === userId,
    );
    this.em.assign(comment, { content });
    await this.em.flush();
    return comment;
  }

  async deleteComment(id: string, userId: string): Promise<void> {
    const comment = await this.hs.verifyOwnership<Comment>(
      this.em,
      Comment,
      id,
      userId,
      (entity, userId) => entity.user.userId === userId,
    );
    await this.em.removeAndFlush(comment);
  }

  async getReactions(postId: number): Promise<Reaction[]> {
    return this.em.find(Reaction, { targetId: postId });
  }

  async addReaction(
    postId: number,
    userId: string,
    dto: CreateReactionDto,
  ): Promise<Reaction> {
    const post = await this.em.findOne(Post, postId);

    if (!post) throw new NotFoundException('Post not found');
    const reaction = new Reaction(userId, postId, dto.type);
    this.em.persist(reaction);
    await this.em.flush();
    return reaction;
  }

  async getReaction(id: string): Promise<Reaction> {
    return this.em.findOne(Reaction, id);
  }

  async updateReaction(
    id: string,
    userId: string,
    dto: UpdateReactionDto,
  ): Promise<Reaction> {
    const reaction = await this.hs.verifyOwnership<Reaction>(
      this.em,
      Reaction,
      id,
      userId,
      (entity, userId) => entity.userId === userId,
    );
    this.em.assign(reaction, dto);
    await this.em.flush();
    return reaction;
  }

  async deleteReaction(reactionId: number, userId: string): Promise<void> {
    const reaction = await this.hs.verifyOwnership<Reaction>(
      this.em,
      Reaction,
      reactionId,
      userId,
      (entity, userId) => entity.userId === userId,
    );
    await this.em.removeAndFlush(reaction);
  }

  async addCommentReaction(
    commentId: string,
    userId: string,
    dto: CreateReactionDto,
  ): Promise<Reaction> {
    const comment = await this.em.findOne(Comment, commentId);

    if (!comment) throw new NotFoundException('Comment not found');
    const reaction = new Reaction(userId, commentId, dto.type);
    this.em.persist(reaction);
    await this.em.flush();
    return reaction;
  }

  async getReactionsByUser(userId: string): Promise<Reaction[]> {
    return this.em.find(Reaction, { userId });
  }

  async getReactionsByPost(postId: number): Promise<Reaction[]> {
    return this.em.find(Reaction, { targetId: postId });
  }
}
