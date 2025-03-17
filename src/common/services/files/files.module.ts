import { DynamicModule, Module } from '@nestjs/common';
import { FileService } from './files.service';

@Module({
  exports: [FileService],
  providers: [FileService],
})
export class FileModule {
  static forRoot(): DynamicModule {
    return {
      module: FileModule,
      providers: [FileService],
      exports: [FileService],
      global: true,
    };
  }
}
