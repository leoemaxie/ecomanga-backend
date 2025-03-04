import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import {
  ApiDataResponse,
  ApiException,
  ApiPaginatedResponse,
  FileUpload,
  NoContent,
  User,
} from 'src/common/decorators';
import {
  Comment as CommentEntity,
  Post as PostEntity,
  Reaction as ReactionEntity,
  User as UserEntity,
} from 'src/entities';
import {
  CreateCommentDto,
  CreatePostDto,
  CreateReactionDto,
  UpdatePostDto,
} from './dto';
import { PostService } from './post.service';

@Controller('post')
@ApiBearerAuth()
@ApiException()
export class PostController {
  constructor(private readonly postService: PostService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new post' })
  @ApiDataResponse(UserEntity)
  create(@User() user: UserEntity, @Body() createPostDto: CreatePostDto) {
    return this.postService.create(user, createPostDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all posts' })
  @ApiPaginatedResponse(PostEntity)
  findAll() {
    return this.postService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a post by id' })
  @ApiDataResponse(PostEntity)
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.postService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a post by id' })
  @ApiDataResponse(PostEntity)
  update(
    @Param('id', ParseIntPipe) id: number,
    @User('id') userId: number,
    @Body() updatePostDto: UpdatePostDto,
  ) {
    return this.postService.update(id, userId, updatePostDto);
  }

  @Delete(':id')
  @NoContent({
    summary: 'Delete a post by id',
    description: 'Post deleted successfully',
  })
  remove(@Param('id', ParseIntPipe) id: number, @User('id') userId: number) {
    return this.postService.remove(id, userId);
  }

  @Get(':slug')
  @ApiOperation({ summary: 'Get a post by slug' })
  @ApiDataResponse(PostEntity)
  findBySlug(@Param('slug') slug: string) {
    return this.postService.findBySlug(slug);
  }

  @Post(':id/comments')
  @ApiOperation({ summary: 'Comment on a post' })
  @ApiDataResponse(CommentEntity)
  comment(
    @Param('id', ParseIntPipe) id: number,
    @User() user: UserEntity,
    @Body() createCommentDto: CreateCommentDto,
  ) {
    return this.postService.addComment(id, user, createCommentDto);
  }

  @Get(':id/comments')
  @ApiOperation({ summary: 'Get comments on a post' })
  @ApiPaginatedResponse(CommentEntity)
  getComments(@Param('id') id: string) {
    return this.postService.getComments(id);
  }

  @Delete(':id/comments/:commentId')
  @NoContent({
    summary: 'Remove a comment from a post',
    description: 'Comment removed successfully',
  })
  removeComment(
    @Param('id', ParseIntPipe) id: number,
    @Param('commentId', ParseIntPipe) commentId: number,
    @User('id') userId: number,
  ) {
    return this.postService.deleteComment(id, commentId, userId);
  }

  @Post(':id/reactions')
  @ApiOperation({ summary: 'React to a post' })
  @ApiDataResponse(PostEntity)
  react(
    @Param('id', ParseIntPipe) id: number,
    @User('id') userId: number,
    @Body() reaction: CreateReactionDto,
  ) {
    return this.postService.addReaction(id, userId, reaction);
  }

  @Get(':id/reactions')
  @ApiOperation({ summary: 'Get reactions on a post' })
  @ApiPaginatedResponse(ReactionEntity)
  getReactions(@Param('id', ParseIntPipe) id: number) {
    return this.postService.getReactions(id);
  }

  @Delete(':id/reactions/:reactionId')
  @NoContent({
    summary: 'Remove a reaction from a post',
    description: 'Reaction removed successfully',
  })
  removeReaction(
    @Param('id', ParseIntPipe) id: number,
    @Param('reactionId', ParseIntPipe) reactionId: number,
    @User('id') userId: number,
  ) {
    return this.postService.deleteReaction(id, reactionId, userId);
  }
}
