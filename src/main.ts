import { NestFactory, Reflector } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { TrimPipe } from './common/pipes/trim.pipe';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { SwaggerErrorsInterceptor } from './common/interceptors/swagger.interceptor';
import metadata from './metadata';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('EcoManga Backend')
    .setDescription('Description of the backend services of the EcoManga App')
    .setVersion('1.0')
    .build();
  await SwaggerModule.loadPluginMetadata(metadata);
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, documentFactory);

  app.setGlobalPrefix('api/v1');
  app.useGlobalPipes(new TrimPipe(), new ValidationPipe({ transform: true }));
  // app.useGlobalFilters(new HttpExceptionFilter());
  // app.useGlobalInterceptors(new SwaggerErrorsInterceptor(new Reflector()));
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
