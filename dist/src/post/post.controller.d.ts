import { CreateCommentDto, CreatePostDto, CreateReactionDto, GetCommentDto, GetPostDto, GetReactionDto, ListCommentDto, PostQueryDto, UpdatePostDto } from './dto';
import { User as UserEntity } from 'src/entities';
import { PostService } from './post.service';
import { FileUploadResponseDto } from 'src/common/dto';
export declare class PostController {
    private readonly postService;
    constructor(postService: PostService);
    create(user: UserEntity, createPostDto: CreatePostDto): Promise<import("src/entities").Post>;
    findAll(query: PostQueryDto): Promise<import("@mikro-orm/core").Loaded<import("src/entities").Post, "author", import("@mikro-orm/core").PopulatePath.ALL, never>[]>;
    findOne(id: number): Promise<import("src/entities").Post>;
    update(id: number, userId: number, updatePostDto: UpdatePostDto): Promise<import("src/entities").Post>;
    remove(id: number, userId: number): Promise<void>;
    findBySlug(slug: string): Promise<GetPostDto>;
    updatePicture(id: number, userId: number, file: Express.Multer.File): Promise<FileUploadResponseDto>;
    removePostImage(id: number, userId: number): Promise<void>;
    comment(id: number, user: UserEntity, createCommentDto: CreateCommentDto): Promise<GetCommentDto>;
    getComments(id: string): Promise<ListCommentDto[]>;
    removeComment(id: number, commentId: number, userId: number): Promise<void>;
    react(id: number, userId: number, reaction: CreateReactionDto): Promise<GetReactionDto>;
    getReactions(id: number): Promise<import("src/entities").Reaction[]>;
    removeReaction(id: number, reactionId: number, userId: number): Promise<void>;
}
