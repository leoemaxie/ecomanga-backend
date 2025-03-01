import { Module } from '@nestjs/common';
import { PostService } from './post.service';
import { PostController } from './post.controller';
import { HelperService } from 'src/common/services';

@Module({
  controllers: [PostController],
  providers: [PostService, HelperService],
})
export class PostModule {}
