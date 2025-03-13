"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "NoContent", {
    enumerable: true,
    get: function() {
        return NoContent;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
function NoContent(options) {
    return (0, _common.applyDecorators)((0, _common.HttpCode)(_common.HttpStatus.NO_CONTENT), (0, _swagger.ApiOperation)({
        summary: options?.summary ?? 'No Content'
    }), (0, _swagger.ApiNoContentResponse)({
        description: options?.description ?? 'Successful Response'
    }));
}

//# sourceMappingURL=helper.decorator.js.map