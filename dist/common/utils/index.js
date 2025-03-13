"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "FileValidator", {
    enumerable: true,
    get: function() {
        return FileValidator;
    }
});
const _common = require("@nestjs/common");
function FileValidator(fileType, maxSize) {
    return new _common.ParseFilePipeBuilder().addFileTypeValidator({
        fileType: fileType ?? /\.(jpe?g|png|gif|pdf|mp4)$/i
    }).addMaxSizeValidator({
        maxSize: maxSize ?? 2 * 1024 * 1024
    }).build({
        errorHttpStatusCode: _common.HttpStatus.BAD_REQUEST
    });
}

//# sourceMappingURL=index.js.map