"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ApiException", {
    enumerable: true,
    get: function() {
        return ApiException;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _dto = require("../dto");
function ApiException(isPublic = false) {
    return (0, _common.applyDecorators)((0, _common.SetMetadata)('swagger/apiResponse', true), ...isPublic ? [] : [
        (0, _swagger.ApiResponse)({
            status: 401,
            description: 'Unauthorized. User is not authorized to access this resource',
            type: _dto.Unauthorized
        })
    ], (0, _swagger.ApiResponse)({
        status: 400,
        description: 'BadRequest. The request could not be completed. This could be due to malformed query, validation error or incorrect / missing request fields',
        type: _dto.BadRequest
    }), (0, _swagger.ApiResponse)({
        status: 500,
        description: 'Internal Server Error. An unexpected error occurred on the server',
        type: _dto.InternalServerError
    }));
}

//# sourceMappingURL=exception-decorator.js.map