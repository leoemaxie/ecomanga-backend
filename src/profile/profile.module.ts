import { Module } from '@nestjs/common';
import { ProfileService } from './profile.service';
import { ProfileController } from './profile.controller';
import { UserService } from 'src/user/user.service';
import { PaymentService } from 'src/payment/payment.service';
import { PostService } from 'src/post/post.service';

@Module({
  controllers: [ProfileController],
  providers: [PaymentService, PostService, ProfileService, UserService],
})
export class ProfileModule {}
