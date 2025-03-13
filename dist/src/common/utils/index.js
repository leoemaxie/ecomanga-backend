"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FileValidator = FileValidator;
const common_1 = require("@nestjs/common");
function FileValidator(fileType, maxSize) {
    return new common_1.ParseFilePipeBuilder()
        .addFileTypeValidator({
        fileType: fileType ?? /\.(jpe?g|png|gif|pdf|mp4)$/i,
    })
        .addMaxSizeValidator({
        maxSize: maxSize ?? 2 * 1024 * 1024,
    })
        .build({
        errorHttpStatusCode: common_1.HttpStatus.BAD_REQUEST,
    });
}
//# sourceMappingURL=index.js.map