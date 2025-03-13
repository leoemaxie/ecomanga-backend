"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ThrottlerConfig = exports.ThrottlerConfigService = void 0;
const config_1 = require("@nestjs/config");
class ThrottlerConfigService {
    static getThrottlerConfig(config) {
        return {
            ttl: config.get('THROTTLE_TTL'),
            limit: config.get('THROTTLE_LIMIT'),
        };
    }
}
exports.ThrottlerConfigService = ThrottlerConfigService;
exports.ThrottlerConfig = {
    module: ThrottlerConfigService,
    imports: [config_1.ConfigModule],
    providers: [
        {
            provide: 'THROTTLER_OPTIONS',
            useFactory: (config) => ThrottlerConfigService.getThrottlerConfig(config),
            inject: [config_1.ConfigService],
        },
    ],
    exports: ['THROTTLER_OPTIONS'],
};
//# sourceMappingURL=throttler.config.js.map