"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AppModule", {
    enumerable: true,
    get: function() {
        return AppModule;
    }
});
const _common = require("@nestjs/common");
const _config = require("@nestjs/config");
const _core = require("@nestjs/core");
const _healthmodule = require("./health/health.module");
const _throttler = require("@nestjs/throttler");
const _eventemitter = require("@nestjs/event-emitter");
const _nestjs = require("@mikro-orm/nestjs");
const _activitymodule = require("./activity/activity.module");
const _productmodule = require("./product/product.module");
const _authmodule = require("./auth/auth.module");
const _usermodule = require("./user/user.module");
const _paymentmodule = require("./payment/payment.module");
const _ordermodule = require("./order/order.module");
const _notificationmodule = require("./notification/notification.module");
const _postmodule = require("./post/post.module");
const _mailmodule = require("./mail/mail.module");
const _guards = require("./common/guards");
const _appservice = require("./app.service");
const _appcontroller = require("./app.controller");
const _cartmodule = require("./cart/cart.module");
const _leaderboardmodule = require("./leaderboard/leaderboard.module");
const _badgemodule = require("./badge/badge.module");
const _challengemodule = require("./challenge/challenge.module");
const _profilemodule = require("./profile/profile.module");
const _helpermodule = require("./common/services/helper/helper.module");
const _mikroormconfig = /*#__PURE__*/ _interop_require_default(require("../mikro-orm.config"));
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
let AppModule = class AppModule {
};
AppModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _config.ConfigModule.forRoot({
                isGlobal: true
            }),
            _throttler.ThrottlerModule.forRootAsync({
                imports: [
                    _config.ConfigModule
                ],
                inject: [
                    _config.ConfigService
                ],
                useFactory: (config)=>[
                        {
                            ttl: config.get('THROTTLE_TTL'),
                            limit: config.get('THROTTLE_LIMIT')
                        }
                    ]
            }),
            _eventemitter.EventEmitterModule.forRoot(),
            _nestjs.MikroOrmModule.forRoot(_mikroormconfig.default),
            _helpermodule.HelperModule.forRoot(),
            _activitymodule.ActivityModule,
            _authmodule.AuthModule,
            _usermodule.UserModule,
            _paymentmodule.PaymentModule,
            _ordermodule.OrderModule,
            _postmodule.PostModule,
            _mailmodule.MailModule,
            _notificationmodule.NotificationModule,
            _cartmodule.CartModule,
            _leaderboardmodule.LeaderboardModule,
            _badgemodule.BadgeModule,
            _challengemodule.ChallengeModule,
            _productmodule.ProductModule,
            _profilemodule.ProfileModule,
            _healthmodule.HealthModule
        ],
        providers: [
            {
                provide: _core.APP_GUARD,
                useClass: _guards.AuthGuard
            },
            {
                provide: _core.APP_GUARD,
                useClass: _guards.RolesGuard
            },
            {
                provide: _core.APP_GUARD,
                useClass: _throttler.ThrottlerGuard
            },
            _core.Reflector,
            _appservice.AppService
        ],
        controllers: [
            _appcontroller.AppController
        ]
    })
], AppModule);

//# sourceMappingURL=app.module.js.map