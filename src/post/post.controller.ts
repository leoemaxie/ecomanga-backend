import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  Query,
  UploadedFile,
  Put,
  HttpStatus,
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
  CreateCommentDto,
  CreatePostDto,
  CreateReactionDto,
  GetCommentDto,
  GetPostDto,
  GetReactionDto,
  ListCommentDto,
  ListPostDto,
  ListReactionDto,
  PostQueryDto,
  UpdatePostDto,
} from './dto';
import { User as UserEntity } from 'src/entities';
import { PostService } from './post.service';
import { FileUploadResponseDto } from 'src/common/dto';
import { FileValidator } from 'src/common/utils';

@Controller('post')
@ApiBearerAuth()
@ApiException()
export class PostController {
  constructor(private readonly postService: PostService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new post' })
  @ApiDataResponse(GetPostDto, { status: HttpStatus.CREATED })
  create(@User() user: UserEntity, @Body() createPostDto: CreatePostDto) {
    return this.postService.create(user, createPostDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all posts' })
  @ApiPaginatedResponse(ListPostDto)
  findAll(@Query() query: PostQueryDto) {
    return this.postService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a post by id' })
  @ApiDataResponse(GetPostDto)
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.postService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a post by id' })
  @ApiDataResponse(GetPostDto)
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

  @Get('slug/:slug')
  @ApiOperation({ summary: 'Get a post by slug' })
  @ApiDataResponse(GetPostDto)
  findBySlug(@Param('slug') slug: string) {
    return this.postService.findBySlug(slug);
  }

  @Put(':id/image')
  @FileUpload({
    summary: 'Update a post image',
    description: 'Image (JPEG or PNG, max size: 2MB)',
  })
  @ApiDataResponse(FileUploadResponseDto)
  updatePicture(
    @Param('id', ParseIntPipe) id: number,
    @User('id') userId: number,
    @UploadedFile(FileValidator(/jpe?g|png/)) file: Express.Multer.File,
  ) {
    return this.postService.updatePostImage(id, userId, file);
  }

  @Delete(':id/image')
  @NoContent({
    summary: 'Delete a post image',
    description: 'Image deleted successfully',
  })
  removePostImage(
    @Param('id', ParseIntPipe) id: number,
    @User('id') userId: number,
  ) {
    return this.postService.removePostImage(id, userId);
  }

  @Post(':id/comments')
  @ApiOperation({ summary: 'Comment on a post' })
  @ApiDataResponse(GetCommentDto)
  comment(
    @Param('id', ParseIntPipe) id: number,
    @User() user: UserEntity,
    @Body() createCommentDto: CreateCommentDto,
  ) {
    return this.postService.addComment(id, user, createCommentDto);
  }

  @Get(':id/comments')
  @ApiOperation({ summary: 'Get comments on a post' })
  @ApiPaginatedResponse(ListCommentDto)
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
  @ApiDataResponse(GetReactionDto)
  react(
    @Param('id', ParseIntPipe) id: number,
    @User('id') userId: number,
    @Body() reaction: CreateReactionDto,
  ) {
    return this.postService.addReaction(id, userId, reaction);
  }

  @Get(':id/reactions')
  @ApiOperation({ summary: 'Get reactions on a post' })
  @ApiPaginatedResponse(ListReactionDto)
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
