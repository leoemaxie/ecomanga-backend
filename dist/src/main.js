"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const swagger_1 = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const app_module_1 = require("./app.module");
const pipes_1 = require("./common/pipes");
const interceptors_1 = require("./common/interceptors");
const metadata_1 = __importDefault(require("./metadata"));
const helmet_1 = __importDefault(require("helmet"));
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const config = new swagger_1.DocumentBuilder()
        .setTitle('EcoManga Backend')
        .setDescription('Description of the backend services of the EcoManga App')
        .setVersion('1.0')
        .addBearerAuth()
        .build();
    await swagger_1.SwaggerModule.loadPluginMetadata(metadata_1.default);
    const documentFactory = () => swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('docs', app, documentFactory, {
        jsonDocumentUrl: '/docs/json',
    });
    BigInt.prototype.toJSON = function () {
        const int = Number.parseInt(this.toString());
        return int ?? this.toString();
    };
    app.setGlobalPrefix('api/v1');
    app.use((0, helmet_1.default)());
    app.useGlobalPipes(new pipes_1.TrimPipe(), new common_1.ValidationPipe({
        transform: true,
        whitelist: true,
    }));
    app.useGlobalInterceptors(new interceptors_1.ResponseTransformer(new core_1.Reflector()));
    await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
//# sourceMappingURL=main.js.map