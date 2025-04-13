import { DynamicModule } from '@nestjs/common';
import { ThrottlerOptions } from '@nestjs/throttler';
import { ConfigService } from '@nestjs/config';
export declare class ThrottlerConfigService {
    static getThrottlerConfig(config: ConfigService): ThrottlerOptions;
}
export declare const ThrottlerConfig: DynamicModule;
