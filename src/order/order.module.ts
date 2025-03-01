import { Module } from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderController } from './order.controller';
import { HelperService } from 'src/common/services';

@Module({
  controllers: [OrderController],
  providers: [OrderService, HelperService],
})
export class OrderModule {}
