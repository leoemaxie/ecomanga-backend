import { CreateCommentDto, CreatePostDto, CreateReactionDto, GetCommentDto, GetPostDto, GetReactionDto, ListCommentDto, ListPostDto, PostQueryDto, UpdatePostDto } from './dto';
import { User as UserEntity } from 'src/entities';
import { PostService } from './post.service';
export declare class PostController {
    private readonly postService;
    constructor(postService: PostService);
    create(user: UserEntity, createPostDto: CreatePostDto): Promise<GetPostDto>;
    findAll(query: PostQueryDto): Promise<ListPostDto[]>;
    findOne(id: number): Promise<GetPostDto>;
    update(id: number, userId: number, updatePostDto: UpdatePostDto): Promise<GetPostDto>;
    remove(id: number, userId: number): Promise<void>;
    findBySlug(slug: string): Promise<GetPostDto>;
    comment(id: number, user: UserEntity, createCommentDto: CreateCommentDto): Promise<GetCommentDto>;
    getComments(id: string): Promise<ListCommentDto[]>;
    removeComment(id: number, commentId: number, userId: number): Promise<void>;
    react(id: number, userId: number, reaction: CreateReactionDto): Promise<GetReactionDto>;
    getReactions(id: number): Promise<import("src/entities").Reaction[]>;
    removeReaction(id: number, reactionId: number, userId: number): Promise<void>;
}
