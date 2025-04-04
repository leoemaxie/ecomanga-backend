import 'dotenv/config';
import {
  defineConfig,
  GeneratedCacheAdapter,
  LoadStrategy,
  Options,
} from '@mikro-orm/postgresql';
import { TsMorphMetadataProvider } from '@mikro-orm/reflection';
import { Migrator } from '@mikro-orm/migrations';
import { EntityGenerator } from '@mikro-orm/entity-generator';
import { SeedManager } from '@mikro-orm/seeder';
import { NotFoundException } from '@nestjs/common';
import { existsSync, readFileSync } from 'node:fs';

const options = {} as Options;

(async function configureOptions() {
  if (
    process.env.NODE_ENV === 'production' &&
    existsSync('./temp/metadata.json')
  ) {
    options.metadataCache = {
      enabled: true,
      adapter: GeneratedCacheAdapter,
      // temp/metadata.json can be generated via `npx mikro-orm-esm cache:generate --combine`
      options: {
        data: JSON.parse(
          readFileSync('./temp/metadata.json', { encoding: 'utf8' }),
        ),
      },
    };
  } else {
    options.metadataProvider = (
      await import('@mikro-orm/reflection')
    ).TsMorphMetadataProvider;
  }
})();

export default defineConfig({
  entities: ['dist/**/*.entity.js'],
  entitiesTs: ['src/**/*.entity.ts'],
  driverOptions: {
    connection: {
      ssl: {
        rejectUnauthorized: false,
      }
    },
  },
  clientUrl:
    process.env.NODE_ENV === 'production'
      ? process.env.DB_URL
      : process.env.DB_URL_DEV,
  migrations: {
    path: 'dist/db/migrations',
    pathTs: 'src/db/migrations',
  },
  seeder: {
    path: 'dist/db/seeders',
  },
  debug: true,
  extensions: [Migrator, EntityGenerator, SeedManager],
  metadataProvider: TsMorphMetadataProvider,
  loadStrategy: LoadStrategy.JOINED,
  findOneOrFailHandler
    : (entityName: string) => new NotFoundException(`${entityName} not found`),
  ...options,
});
