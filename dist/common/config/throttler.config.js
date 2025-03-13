"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    ThrottlerConfig: function() {
        return ThrottlerConfig;
    },
    ThrottlerConfigService: function() {
        return ThrottlerConfigService;
    }
});
const _config = require("@nestjs/config");
let ThrottlerConfigService = class ThrottlerConfigService {
    static getThrottlerConfig(config) {
        return {
            ttl: config.get('THROTTLE_TTL'),
            limit: config.get('THROTTLE_LIMIT')
        };
    }
};
const ThrottlerConfig = {
    module: ThrottlerConfigService,
    imports: [
        _config.ConfigModule
    ],
    providers: [
        {
            provide: 'THROTTLER_OPTIONS',
            useFactory: (config)=>ThrottlerConfigService.getThrottlerConfig(config),
            inject: [
                _config.ConfigService
            ]
        }
    ],
    exports: [
        'THROTTLER_OPTIONS'
    ]
};

//# sourceMappingURL=throttler.config.js.map