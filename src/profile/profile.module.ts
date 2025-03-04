import { Module } from '@nestjs/common';
import { ProfileService } from './profile.service';
import { ProfileController } from './profile.controller';
import { UserService } from 'src/user/user.service';
import { PostService } from 'src/post/post.service';

@Module({
  controllers: [ProfileController],
  providers: [PostService, ProfileService, UserService],
})
export class ProfileModule {}
