"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FileUpload = FileUpload;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const swagger_1 = require("@nestjs/swagger");
const dto_1 = require("../dto");
function FileUpload(options) {
    return (0, common_1.applyDecorators)((0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)(options?.fieldName ?? 'file')), (0, swagger_1.ApiOperation)({ summary: options?.summary ?? 'Upload a file' }), (0, swagger_1.ApiConsumes)('multipart/form-data'), (0, swagger_1.ApiBody)({
        description: options?.description,
        type: dto_1.FileUploadDto,
    }));
}
//# sourceMappingURL=file.decorator.ts.js.map