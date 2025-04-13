"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const postgresql_1 = require("@mikro-orm/postgresql");
const reflection_1 = require("@mikro-orm/reflection");
const migrations_1 = require("@mikro-orm/migrations");
const entity_generator_1 = require("@mikro-orm/entity-generator");
const seeder_1 = require("@mikro-orm/seeder");
const common_1 = require("@nestjs/common");
const node_fs_1 = require("node:fs");
const options = {};
(async function configureOptions() {
    if (process.env.NODE_ENV === 'production' &&
        (0, node_fs_1.existsSync)('./temp/metadata.json')) {
        options.metadataCache = {
            enabled: true,
            adapter: postgresql_1.GeneratedCacheAdapter,
            options: {
                data: JSON.parse((0, node_fs_1.readFileSync)('./temp/metadata.json', { encoding: 'utf8' })),
            },
        };
    }
    else {
        options.metadataProvider = (await Promise.resolve().then(() => __importStar(require('@mikro-orm/reflection')))).TsMorphMetadataProvider;
    }
})();
exports.default = (0, postgresql_1.defineConfig)({
    entities: ['dist/**/*.entity.js'],
    entitiesTs: ['src/**/*.entity.ts'],
    driverOptions: {
        connection: {
            ssl: {
                rejectUnauthorized: false,
            }
        },
    },
    clientUrl: process.env.NODE_ENV === 'production'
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
    extensions: [migrations_1.Migrator, entity_generator_1.EntityGenerator, seeder_1.SeedManager],
    metadataProvider: reflection_1.TsMorphMetadataProvider,
    loadStrategy: postgresql_1.LoadStrategy.JOINED,
    findOneOrFailHandler: (entityName) => new common_1.NotFoundException(`${entityName} not found`),
    ...options,
});
//# sourceMappingURL=mikro-orm.config.js.map