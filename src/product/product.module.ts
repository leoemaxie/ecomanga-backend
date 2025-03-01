import { Module } from '@nestjs/common';
import { ProductService } from './product.service';
import { ProductController } from './product.controller';
import { HelperService } from 'src/common/services';

@Module({
  controllers: [ProductController],
  providers: [ProductService, HelperService],
})
export class ProductModule {}
