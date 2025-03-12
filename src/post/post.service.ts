import { Injectable, NotFoundException } from '@nestjs/common';
import { EntityManager, PopulateHint } from '@mikro-orm/postgresql';
import { HelperService } from 'src/common/services';
import { Comment, Post, Reaction, User } from 'src/entities';
import { Request } from 'express';
import {
  CreateCommentDto,
  CreatePostDto,
  CreateReactionDto,
  GetPostDto,
  ListPostDto,
  PostQueryDto,
  UpdatePostDto,
  UpdateReactionDto,
} from './dto';
import { MappedData, PaginatedResponseDto } from 'src/common/dto';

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

  async findAll(
    req: Request,
    query: PostQueryDto,
    userId?: number,
  ): Promise<PaginatedResponseDto<Post>> {
    const fields = this.hs.mapDtoToFields(Post, ListPostDto);
    const [posts, count] = await this.em.findAndCount(
      Post,
      {},
      {
        fields,
        populate: ['author.username'],
      },
    );
    return this.hs.paginate(
      posts,
      //this.hs.mapEntityToDto(posts, ListPostDto, { author: 'username' }),
      this.hs.computePagination(req, query, count),
    );
  }

  async findOne(id: number): Promise<MappedData<GetPostDto>> {
    const fields = this.hs.mapDtoToFields(Post, GetPostDto);
    const post = await this.em.findOne(Post, id, {
      fields,
      populate: ['content', 'author.username'],
    });
    if (!post) throw new NotFoundException('Post not found');
    return this.hs.mapEntityToDto(post, GetPostDto, { author: 'username' });
  }

  async update(id: number, userId: number, dto: UpdatePostDto): Promise<Post> {
    const post = await this.em.findOne(Post, id);
    this.hs.verifyOwnership(
      post,
      userId,
      (entity, userId) => entity.author.id === userId,
    );
    this.em.assign(post, dto);
    await this.em.flush();
    return post;
  }

  async remove(id: number, userId: number): Promise<void> {
    const post = await this.em.findOne(Post, id);
    this.hs.verifyOwnership(
      post,
      userId,
      (entity, userId) => entity.author.id === userId,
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
    this.em.persistAndFlush(comment);
    return comment;
  }

  async getComment(id: number): Promise<Comment> {
    return this.em.findOne(Comment, { id });
  }

  async updateComment(
    id: number,
    postId: number,
    userId: number,
    content: string,
  ): Promise<Comment> {
    const comment = await this.em.findOne(Comment, { id, targetId: postId });

    this.hs.verifyOwnership<Comment>(
      comment,
      userId,
      (entity, userId) => entity.user.id === userId,
    );
    this.em.assign(comment, { content });
    await this.em.flush();
    return comment;
  }

  async deleteComment(
    id: number,
    postId: number,
    userId: number,
  ): Promise<void> {
    const comment = await this.em.findOne(Comment, { id, targetId: postId });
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
    id: number,
    postId: number,
    userId: number,
    dto: UpdateReactionDto,
  ): Promise<Reaction> {
    const reaction = await this.em.findOne(Reaction, { id, targetId: postId });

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
    const reaction = await this.em.findOne(Reaction, { id, targetId: postId });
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
    const comment = await this.em.findOne(Comment, commentId);

    if (!comment) throw new NotFoundException('Comment not found');
    const reaction = new Reaction(userId, commentId, dto.type);
    this.em.persist(reaction);
    await this.em.flush();
    return reaction;
  }

  async getReactionsByUser(userId: number): Promise<Reaction[]> {
    return this.em.find(Reaction, { userId });
  }

  async getReactionsByPost(postId: number): Promise<Reaction[]> {
    return this.em.find(Reaction, { targetId: postId });
  }
}
