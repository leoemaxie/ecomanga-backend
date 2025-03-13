import { EntityManager } from '@mikro-orm/postgresql';
import { HelperService } from 'src/common/services';
import { Reaction, User } from 'src/entities';
import { CreateCommentDto, CreatePostDto, CreateReactionDto, GetCommentDto, GetPostDto, GetReactionDto, ListCommentDto, ListPostDto, PostQueryDto, UpdatePostDto, UpdateReactionDto } from './dto';
export declare class PostService {
    private readonly em;
    private readonly hs;
    constructor(em: EntityManager, hs: HelperService);
    create(user: User, dto: CreatePostDto): Promise<GetPostDto>;
    findAll(query: PostQueryDto, userId?: number): Promise<ListPostDto[]>;
    findOne(id: number): Promise<GetPostDto>;
    update(id: number, userId: number, dto: UpdatePostDto): Promise<GetPostDto>;
    remove(id: number, userId: number): Promise<void>;
    findBySlug(slug: string): Promise<GetPostDto>;
    getComments(postId: string): Promise<ListCommentDto[]>;
    addComment(postId: number, user: User, dto: CreateCommentDto): Promise<GetCommentDto>;
    getComment(id: number): Promise<GetCommentDto>;
    updateComment(id: number, postId: number, userId: number, content: string): Promise<GetCommentDto>;
    deleteComment(id: number, postId: number, userId: number): Promise<void>;
    getReactions(postId: number): Promise<Reaction[]>;
    addReaction(postId: number, userId: number, dto: CreateReactionDto): Promise<GetReactionDto>;
    getReaction(id: string): Promise<GetReactionDto>;
    updateReaction(id: number, postId: number, userId: number, dto: UpdateReactionDto): Promise<Reaction>;
    deleteReaction(id: number, postId: number, userId: number): Promise<void>;
    addCommentReaction(commentId: string, userId: number, dto: CreateReactionDto): Promise<Reaction>;
    getReactionsByUser(userId: number): Promise<GetReactionDto[]>;
    getReactionsByPost(postId: number): Promise<GetReactionDto>;
}
