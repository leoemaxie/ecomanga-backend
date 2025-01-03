import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { HelperService } from 'src/common/services';

@Module({
  providers: [UserService, HelperService],
  exports: [UserService],
  controllers: [UserController],
})
export class UserModule {}
