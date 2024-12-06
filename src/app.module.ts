import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { PostgreSqlDriver } from '@mikro-orm/postgresql';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { AuthService } from './auth/auth.service';
import { PaymentModule } from './payment/payment.module';
import { OrderModule } from './order/order.module';
import { ActivityModule } from './activity/activity.module';
import { PostModule } from './post/post.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    MikroOrmModule.forRoot({
      entities: ['./dist/entities'],
      entitiesTs: ['./src/entities'],
      clientUrl: process.env.DB_URL,
      driver: PostgreSqlDriver,
      driverOptions: {
        connection: {
          ssl: {
            rejectUnauthorized: false,
          }
        },
      },
      autoLoadEntities: true,
    }),
    AuthModule,
    UserModule,
    PaymentModule,
    OrderModule,
    ActivityModule,
    PostModule,
  ],
  controllers: [AppController],
  providers: [AppService, JwtService],
})
export class AppModule {}
