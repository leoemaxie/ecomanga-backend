"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
const _core = require("@nestjs/core");
const _swagger = require("@nestjs/swagger");
const _common = require("@nestjs/common");
const _appmodule = require("./app.module");
const _pipes = require("./common/pipes");
const _interceptors = require("./common/interceptors");
const _metadata = /*#__PURE__*/ _interop_require_default(require("./metadata"));
const _helmet = /*#__PURE__*/ _interop_require_default(require("helmet"));
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
async function bootstrap() {
    const app = await _core.NestFactory.create(_appmodule.AppModule);
    const config = new _swagger.DocumentBuilder().setTitle('EcoManga Backend').setDescription('Description of the backend services of the EcoManga App').setVersion('1.0').addBearerAuth().build();
    await _swagger.SwaggerModule.loadPluginMetadata(_metadata.default);
    const documentFactory = ()=>_swagger.SwaggerModule.createDocument(app, config);
    _swagger.SwaggerModule.setup('docs', app, documentFactory, {
        jsonDocumentUrl: '/docs/json'
    });
    BigInt.prototype.toJSON = function() {
        const int = Number.parseInt(this.toString());
        return int ?? this.toString();
    };
    app.setGlobalPrefix('api/v1');
    app.use((0, _helmet.default)());
    app.useGlobalPipes(new _pipes.TrimPipe(), new _common.ValidationPipe({
        transform: true,
        whitelist: true
    }));
    app.useGlobalInterceptors(new _interceptors.ResponseTransformer(new _core.Reflector()));
    await app.listen(process.env.PORT ?? 3000);
}
bootstrap();

//# sourceMappingURL=main.js.map