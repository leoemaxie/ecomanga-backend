import { DynamicModule } from '@nestjs/common';
import { ThrottlerOptions } from '@nestjs/throttler';
import { ConfigModule, ConfigService } from '@nestjs/config';

export class ThrottlerConfigService {
  static getThrottlerConfig(config: ConfigService): ThrottlerOptions {
    return {
      ttl: config.get<number>('THROTTLE_TTL'),
      limit: config.get<number>('THROTTLE_LIMIT'),
    };
  }
}

export const ThrottlerConfig: DynamicModule = {
  module: ThrottlerConfigService,
  imports: [ConfigModule],
  providers: [
    {
      provide: 'THROTTLER_OPTIONS',
      useFactory: (config: ConfigService) =>
        ThrottlerConfigService.getThrottlerConfig(config),
      inject: [ConfigService],
    },
  ],
  exports: ['THROTTLER_OPTIONS'],
};
