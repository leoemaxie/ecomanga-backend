import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { Reflector, APP_GUARD } from '@nestjs/core';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { PostgreSqlDriver } from '@mikro-orm/postgresql';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { PaymentModule } from './payment/payment.module';
import { OrderModule } from './order/order.module';
import { ActivityModule } from './activity/activity.module';
import { PostModule } from './post/post.module';
import { MailModule } from './mail/mail.module';
import { AuthGuard } from './common/guards';
import { AppService } from './app.service';
import { AppController } from './app.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    EventEmitterModule.forRoot(),
    MikroOrmModule.forRoot({
      entities: ['./dist/src/entities'],
      entitiesTs: ['./src/entities'],
      clientUrl: process.env.DB_URL,
      driver: PostgreSqlDriver,
      driverOptions: {
        connection: {
          ssl: {
            rejectUnauthorized: false,
          },
        },
      },
    }),
    AuthModule,
    UserModule,
    PaymentModule,
    OrderModule,
    ActivityModule,
    PostModule,
    MailModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
    Reflector,
    AppService,
  ],
  controllers: [AppController],
})
export class AppModule {}
