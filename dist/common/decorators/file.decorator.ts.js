"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "FileUpload", {
    enumerable: true,
    get: function() {
        return FileUpload;
    }
});
const _common = require("@nestjs/common");
const _platformexpress = require("@nestjs/platform-express");
const _swagger = require("@nestjs/swagger");
const _dto = require("../dto");
function FileUpload(options) {
    return (0, _common.applyDecorators)((0, _common.UseInterceptors)((0, _platformexpress.FileInterceptor)(options?.fieldName ?? 'file')), (0, _swagger.ApiOperation)({
        summary: options?.summary ?? 'Upload a file'
    }), (0, _swagger.ApiConsumes)('multipart/form-data'), (0, _swagger.ApiBody)({
        description: options?.description,
        type: _dto.FileUploadDto
    }));
}

//# sourceMappingURL=file.decorator.ts.js.map