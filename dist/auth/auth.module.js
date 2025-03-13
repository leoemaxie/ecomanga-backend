"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AuthModule", {
    enumerable: true,
    get: function() {
        return AuthModule;
    }
});
const _common = require("@nestjs/common");
const _passport = require("@nestjs/passport");
const _jwt = require("@nestjs/jwt");
const _config = require("@nestjs/config");
const _cachemanager = require("@nestjs/cache-manager");
const _authcontroller = require("./auth.controller");
const _authservice = require("./auth.service");
const _googlestrategy = require("./strategy/google.strategy");
const _jwtstrategy = require("./strategy/jwt.strategy");
const _facebookstrategy = require("./strategy/facebook.strategy");
const _localstrategy = require("./strategy/local.strategy");
const _usermodule = require("../user/user.module");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
let AuthModule = class AuthModule {
};
AuthModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _cachemanager.CacheModule.registerAsync({
                imports: [
                    _config.ConfigModule
                ],
                useFactory: async (configService)=>({
                        ttl: configService.get('CACHE_TTL') ?? 60 * 60 * 7
                    }),
                inject: [
                    _config.ConfigService
                ]
            }),
            _usermodule.UserModule,
            _passport.PassportModule,
            _jwt.JwtModule
        ],
        controllers: [
            _authcontroller.AuthController
        ],
        providers: [
            _authservice.AuthService,
            _googlestrategy.GoogleStrategy,
            _jwtstrategy.JwtStrategy,
            _facebookstrategy.FacebookStrategy,
            _localstrategy.LocalStrategy
        ]
    })
], AuthModule);

//# sourceMappingURL=auth.module.js.map