import { EntityManager } from '@mikro-orm/postgresql';
import { HelperService } from 'src/common/services';
import { Comment, Post, Reaction, User } from 'src/entities';
import { Request } from 'express';
import { CreateCommentDto, CreatePostDto, CreateReactionDto, GetPostDto, PostQueryDto, UpdatePostDto, UpdateReactionDto } from './dto';
export declare class PostService {
    private readonly em;
    private readonly hs;
    constructor(em: EntityManager, hs: HelperService);
    create(user: User, dto: CreatePostDto): Promise<Post>;
    findAll(req: Request, query: PostQueryDto, userId?: number): Promise<Post[]>;
    findOne(id: number): Promise<GetPostDto>;
    update(id: number, userId: number, dto: UpdatePostDto): Promise<Post>;
    remove(id: number, userId: number): Promise<void>;
    findBySlug(slug: string): Promise<Post>;
    getComments(postId: string): Promise<Comment[]>;
    addComment(postId: number, user: User, dto: CreateCommentDto): Promise<Comment>;
    getComment(id: number): Promise<Comment>;
    updateComment(id: number, postId: number, userId: number, content: string): Promise<Comment>;
    deleteComment(id: number, postId: number, userId: number): Promise<void>;
    getReactions(postId: number): Promise<Reaction[]>;
    addReaction(postId: number, userId: number, dto: CreateReactionDto): Promise<Reaction>;
    getReaction(id: string): Promise<Reaction>;
    updateReaction(id: number, postId: number, userId: number, dto: UpdateReactionDto): Promise<Reaction>;
    deleteReaction(id: number, postId: number, userId: number): Promise<void>;
    addCommentReaction(commentId: string, userId: number, dto: CreateReactionDto): Promise<Reaction>;
    getReactionsByUser(userId: number): Promise<Reaction[]>;
    getReactionsByPost(postId: number): Promise<Reaction[]>;
}
