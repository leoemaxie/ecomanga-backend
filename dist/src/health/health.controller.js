"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HealthController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const terminus_1 = require("@nestjs/terminus");
const decorators_1 = require("../common/decorators");
let HealthController = class HealthController {
    configService;
    health;
    http;
    db;
    memory;
    disk;
    constructor(configService, health, http, db, memory, disk) {
        this.configService = configService;
        this.health = health;
        this.http = http;
        this.db = db;
        this.memory = memory;
        this.disk = disk;
    }
    check() {
        return this.health.check([
            () => this.http.pingCheck('my-service', this.configService.get('MY_SERVICE_URL') ||
                'http://localhost:3000'),
        ]);
    }
    checkResponse() {
        return this.health.check([
            () => this.http.responseCheck('my-external-service', this.configService.get('MY_EXTERNAL_SERVICE_URL') ||
                'http://localhost:3000', (res) => res.status === 204),
        ]);
    }
    checkDb() {
        return this.health.check([() => this.db.pingCheck('database')]);
    }
    checkMem() {
        return this.health.check([
            () => this.memory.checkHeap('memory_heap', 150 * 1024 * 1024),
        ]);
    }
    checkStorage() {
        return this.health.check([
            () => this.disk.checkStorage('storage', {
                path: '/',
                threshold: 250 * 1024 * 1024 * 1024,
            }),
        ]);
    }
};
exports.HealthController = HealthController;
__decorate([
    (0, common_1.Get)(),
    (0, terminus_1.HealthCheck)(),
    openapi.ApiResponse({ status: 200, type: Object }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], HealthController.prototype, "check", null);
__decorate([
    (0, common_1.Get)(),
    (0, terminus_1.HealthCheck)(),
    openapi.ApiResponse({ status: 200, type: Object }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], HealthController.prototype, "checkResponse", null);
__decorate([
    (0, common_1.Get)(),
    (0, terminus_1.HealthCheck)(),
    openapi.ApiResponse({ status: 200, type: Object }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], HealthController.prototype, "checkDb", null);
__decorate([
    (0, common_1.Get)(),
    (0, terminus_1.HealthCheck)(),
    openapi.ApiResponse({ status: 200, type: Object }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], HealthController.prototype, "checkMem", null);
__decorate([
    (0, common_1.Get)(),
    (0, terminus_1.HealthCheck)(),
    openapi.ApiResponse({ status: 200, type: Object }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], HealthController.prototype, "checkStorage", null);
exports.HealthController = HealthController = __decorate([
    (0, decorators_1.Public)(),
    (0, common_1.Controller)('health'),
    __metadata("design:paramtypes", [config_1.ConfigService,
        terminus_1.HealthCheckService,
        terminus_1.HttpHealthIndicator,
        terminus_1.MikroOrmHealthIndicator,
        terminus_1.MemoryHealthIndicator,
        terminus_1.DiskHealthIndicator])
], HealthController);
//# sourceMappingURL=health.controller.js.map