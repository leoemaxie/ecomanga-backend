"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const core_1 = require("@nestjs/core");
const health_module_1 = require("./health/health.module");
const throttler_1 = require("@nestjs/throttler");
const event_emitter_1 = require("@nestjs/event-emitter");
const nestjs_1 = require("@mikro-orm/nestjs");
const activity_module_1 = require("./activity/activity.module");
const product_module_1 = require("./product/product.module");
const auth_module_1 = require("./auth/auth.module");
const user_module_1 = require("./user/user.module");
const payment_module_1 = require("./payment/payment.module");
const order_module_1 = require("./order/order.module");
const notification_module_1 = require("./notification/notification.module");
const post_module_1 = require("./post/post.module");
const mail_module_1 = require("./mail/mail.module");
const guards_1 = require("./common/guards");
const app_service_1 = require("./app.service");
const app_controller_1 = require("./app.controller");
const cart_module_1 = require("./cart/cart.module");
const leaderboard_module_1 = require("./leaderboard/leaderboard.module");
const badge_module_1 = require("./badge/badge.module");
const community_module_1 = require("./community/community.module");
const challenge_module_1 = require("./challenge/challenge.module");
const profile_module_1 = require("./profile/profile.module");
const helper_module_1 = require("./common/services/helper/helper.module");
const files_module_1 = require("./common/services/files/files.module");
const mikro_orm_config_1 = __importDefault(require("../mikro-orm.config"));
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
            }),
            throttler_1.ThrottlerModule.forRootAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: (config) => [
                    {
                        ttl: config.get('THROTTLE_TTL') ?? 60,
                        limit: config.get('THROTTLE_LIMIT') ?? 10,
                    },
                ],
            }),
            event_emitter_1.EventEmitterModule.forRoot(),
            nestjs_1.MikroOrmModule.forRoot(mikro_orm_config_1.default),
            helper_module_1.HelperModule.forRoot(),
            files_module_1.FileModule.forRoot(),
            activity_module_1.ActivityModule,
            auth_module_1.AuthModule,
            user_module_1.UserModule,
            payment_module_1.PaymentModule,
            order_module_1.OrderModule,
            post_module_1.PostModule,
            mail_module_1.MailModule,
            notification_module_1.NotificationModule,
            cart_module_1.CartModule,
            leaderboard_module_1.LeaderboardModule,
            badge_module_1.BadgeModule,
            community_module_1.CommunityModule,
            challenge_module_1.ChallengeModule,
            product_module_1.ProductModule,
            profile_module_1.ProfileModule,
            health_module_1.HealthModule,
        ],
        providers: [
            {
                provide: core_1.APP_GUARD,
                useClass: guards_1.AuthGuard,
            },
            {
                provide: core_1.APP_GUARD,
                useClass: guards_1.RolesGuard,
            },
            {
                provide: core_1.APP_GUARD,
                useClass: throttler_1.ThrottlerGuard,
            },
            core_1.Reflector,
            app_service_1.AppService,
        ],
        controllers: [app_controller_1.AppController],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map