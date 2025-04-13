import { ConfigService } from '@nestjs/config';
import { HealthCheckService, HttpHealthIndicator, MikroOrmHealthIndicator, MemoryHealthIndicator, DiskHealthIndicator } from '@nestjs/terminus';
export declare class HealthController {
    private readonly configService;
    private readonly health;
    private readonly http;
    private readonly db;
    private readonly memory;
    private readonly disk;
    constructor(configService: ConfigService, health: HealthCheckService, http: HttpHealthIndicator, db: MikroOrmHealthIndicator, memory: MemoryHealthIndicator, disk: DiskHealthIndicator);
    check(): Promise<import("@nestjs/terminus").HealthCheckResult>;
    checkResponse(): Promise<import("@nestjs/terminus").HealthCheckResult>;
    checkDb(): Promise<import("@nestjs/terminus").HealthCheckResult>;
    checkMem(): Promise<import("@nestjs/terminus").HealthCheckResult>;
    checkStorage(): Promise<import("@nestjs/terminus").HealthCheckResult>;
}
