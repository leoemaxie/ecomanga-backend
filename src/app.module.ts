import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { Reflector, APP_GUARD } from '@nestjs/core';
import { HealthModule } from './health/health.module';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { ActivityModule } from './activity/activity.module';
import { ProductModule } from './product/product.module';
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
import { CommunityModule } from './community/community.module';
import { ChallengeModule } from './challenge/challenge.module';
import { ProfileModule } from './profile/profile.module';
import { HelperModule } from './common/services/helper/helper.module';
import { FileModule } from './common/services/files/files.module';
import dbConfig from '../mikro-orm.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ThrottlerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => [
        {
          ttl: config.get('THROTTLE_TTL') ?? 60,
          limit: config.get('THROTTLE_LIMIT') ?? 10,
        },
      ],
    }),
    EventEmitterModule.forRoot(),
    MikroOrmModule.forRoot(dbConfig),
    HelperModule.forRoot(),
    FileModule.forRoot(),
    ActivityModule,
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
    CommunityModule,
    ChallengeModule,
    ProductModule,
    ProfileModule,
    HealthModule,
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
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
    Reflector,
    AppService,
  ],
  controllers: [AppController],
})
export class AppModule {}
