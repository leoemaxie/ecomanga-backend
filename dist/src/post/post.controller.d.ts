import { CreateCommentDto, CreatePostDto, CreateReactionDto, GetPostDto, PostQueryDto, UpdatePostDto } from './dto';
import { Request } from 'express';
import { User as UserEntity } from 'src/entities';
import { PostService } from './post.service';
export declare class PostController {
    private readonly postService;
    constructor(postService: PostService);
    create(user: UserEntity, createPostDto: CreatePostDto): Promise<import("src/entities").Post>;
    findAll(req: Request, query: PostQueryDto): Promise<import("src/entities").Post[]>;
    findOne(id: number): Promise<GetPostDto>;
    update(id: number, userId: number, updatePostDto: UpdatePostDto): Promise<import("src/entities").Post>;
    remove(id: number, userId: number): Promise<void>;
    findBySlug(slug: string): Promise<import("src/entities").Post>;
    comment(id: number, user: UserEntity, createCommentDto: CreateCommentDto): Promise<import("src/entities").Comment>;
    getComments(id: string): Promise<import("src/entities").Comment[]>;
    removeComment(id: number, commentId: number, userId: number): Promise<void>;
    react(id: number, userId: number, reaction: CreateReactionDto): Promise<import("src/entities").Reaction>;
    getReactions(id: number): Promise<import("src/entities").Reaction[]>;
    removeReaction(id: number, reactionId: number, userId: number): Promise<void>;
}
