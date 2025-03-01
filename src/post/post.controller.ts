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
import { PostService } from './post.service';
import { ApiException, User } from 'src/common/decorators';
import { CreatePostDto, UpdatePostDto } from './dto';

@Controller('post')
@ApiBearerAuth()
@ApiException()
export class PostController {
  constructor(private readonly postService: PostService) {}

  // @Post()
  // @ApiOperation({ summary: 'Create a new post' })
  // create(@User() userEntity, @Body() createPostDto: CreatePostDto) {
  //   return this.postService.create(userEntity, createPostDto);
  // }

  // @Get()
  // @ApiOperation({ summary: 'Get all posts' })
  // findAll() {
  //   return this.postService.findAll();
  // }

  // @Get(':id')
  // @ApiOperation({ summary: 'Get a post by id' })
  // findOne(@Param('id', ParseIntPipe) id: number) {
  //   return this.postService.findOne(id);
  // }

  // @Patch(':id')
  // @ApiOperation({ summary: 'Update a post by id' })
  // update(@Param('id', ParseIntPipe) id: number, @Body() updatePostDto: UpdatePostDto) {
  //   return this.postService.update(id, updatePostDto);
  // }

  // @Delete(':id')
  // @ApiOperation({ summary: 'Delete a post by id' })
  // remove(@Param('id') id: string) {
  //   return this.postService.remove(+id);
  // }
}
