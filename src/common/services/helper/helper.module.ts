import { DynamicModule, Module } from '@nestjs/common';
import { HelperService } from './helper.service';

@Module({
  exports: [HelperService],
  providers: [HelperService],
})
export class HelperModule {
  static forRoot(): DynamicModule {
    return {
      module: HelperModule,
      providers: [HelperService],
      exports: [HelperService],
      global: true,
    };
  }
}
