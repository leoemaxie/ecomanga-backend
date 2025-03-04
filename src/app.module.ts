import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { Reflector, APP_GUARD } from '@nestjs/core';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { PaymentModule } from './payment/payment.module';
import { OrderModule } from './order/order.module';
import { NotificationModule } from './notification/notification.module';
import { PostModule } from './post/post.module';
import { MailModule } from './mail/mail.module';
import { AuthGuard, RolesGuard } from './common/guards';
import { AppService } from './app.service';
import { AppController } from './app.controller';
import { CartModule } from './cart/cart.module';
import { LeaderboardModule } from './leaderboard/leaderboard.module';
import { BadgeModule } from './badge/badge.module';
import { ChallengeModule } from './challenge/challenge.module';
import { ProfileModule } from './profile/profile.module';
import { HelperModule } from './common/services/helper/helper.module';
import dbConfig from '../mikro-orm.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    EventEmitterModule.forRoot(),
    MikroOrmModule.forRoot(dbConfig),
    HelperModule.forRoot(),
    AuthModule,
    UserModule,
    PaymentModule,
    OrderModule,
    PostModule,
    MailModule,
    NotificationModule,
    CartModule,
    LeaderboardModule,
    BadgeModule,
    ChallengeModule,
    ProfileModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
    Reflector,
    AppService,
  ],
  controllers: [AppController],
})
export class AppModule {}
