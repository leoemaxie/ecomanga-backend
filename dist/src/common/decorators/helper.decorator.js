"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NoContent = NoContent;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
function NoContent(options) {
    return (0, common_1.applyDecorators)((0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT), (0, swagger_1.ApiOperation)({ summary: options?.summary ?? 'No Content' }), (0, swagger_1.ApiNoContentResponse)({
        description: options?.description ?? 'Successful Response',
    }));
}
//# sourceMappingURL=helper.decorator.js.map