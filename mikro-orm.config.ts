import 'dotenv/config';
import { MikroORM } from '@mikro-orm/core';
import { PostgreSqlDriver } from '@mikro-orm/postgresql';

export default {
  entities: ['./src/entities'],
  clientUrl: process.env.DB_URL,
  driver: PostgreSqlDriver,
  driverOptions: {
    connection: {
      ssl: { rejectUnauthorized: false },
    },
  },
} as Parameters<typeof MikroORM.init>[0];
