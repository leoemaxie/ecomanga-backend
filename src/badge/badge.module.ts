import { Module } from '@nestjs/common';
import { BadgeService } from './badge.service';
import { BadgeController } from './badge.controller';
import { HelperService } from 'src/common/services';

@Module({
  controllers: [BadgeController],
  providers: [BadgeService, HelperService],
})
export class BadgeModule {}
