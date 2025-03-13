"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "HealthController", {
    enumerable: true,
    get: function() {
        return HealthController;
    }
});
const _common = require("@nestjs/common");
const _config = require("@nestjs/config");
const _terminus = require("@nestjs/terminus");
const _decorators = require("../common/decorators");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
let HealthController = class HealthController {
    check() {
        return this.health.check([
            ()=>this.http.pingCheck('my-service', this.configService.get('MY_SERVICE_URL') || 'http://localhost:3000')
        ]);
    }
    checkResponse() {
        return this.health.check([
            ()=>this.http.responseCheck('my-external-service', this.configService.get('MY_EXTERNAL_SERVICE_URL') || 'http://localhost:3000', (res)=>res.status === 204)
        ]);
    }
    checkDb() {
        return this.health.check([
            ()=>this.db.pingCheck('database')
        ]);
    }
    checkMem() {
        return this.health.check([
            ()=>this.memory.checkHeap('memory_heap', 150 * 1024 * 1024)
        ]);
    }
    checkStorage() {
        return this.health.check([
            ()=>this.disk.checkStorage('storage', {
                    path: '/',
                    threshold: 250 * 1024 * 1024 * 1024
                })
        ]);
    }
    constructor(configService, health, http, db, memory, disk){
        this.configService = configService;
        this.health = health;
        this.http = http;
        this.db = db;
        this.memory = memory;
        this.disk = disk;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _terminus.HealthCheck)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", void 0)
], HealthController.prototype, "check", null);
_ts_decorate([
    (0, _common.Get)(),
    (0, _terminus.HealthCheck)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", void 0)
], HealthController.prototype, "checkResponse", null);
_ts_decorate([
    (0, _common.Get)(),
    (0, _terminus.HealthCheck)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", void 0)
], HealthController.prototype, "checkDb", null);
_ts_decorate([
    (0, _common.Get)(),
    (0, _terminus.HealthCheck)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", void 0)
], HealthController.prototype, "checkMem", null);
_ts_decorate([
    (0, _common.Get)(),
    (0, _terminus.HealthCheck)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", void 0)
], HealthController.prototype, "checkStorage", null);
HealthController = _ts_decorate([
    (0, _decorators.Public)(),
    (0, _common.Controller)('health'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _config.ConfigService === "undefined" ? Object : _config.ConfigService,
        typeof _terminus.HealthCheckService === "undefined" ? Object : _terminus.HealthCheckService,
        typeof _terminus.HttpHealthIndicator === "undefined" ? Object : _terminus.HttpHealthIndicator,
        typeof _terminus.MikroOrmHealthIndicator === "undefined" ? Object : _terminus.MikroOrmHealthIndicator,
        typeof _terminus.MemoryHealthIndicator === "undefined" ? Object : _terminus.MemoryHealthIndicator,
        typeof _terminus.DiskHealthIndicator === "undefined" ? Object : _terminus.DiskHealthIndicator
    ])
], HealthController);

//# sourceMappingURL=health.controller.js.map