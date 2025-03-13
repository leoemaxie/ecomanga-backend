"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiException = ApiException;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const dto_1 = require("../dto");
function ApiException(isPublic = false) {
    return (0, common_1.applyDecorators)((0, common_1.SetMetadata)('swagger/apiResponse', true), ...(isPublic
        ? []
        : [
            (0, swagger_1.ApiResponse)({
                status: 401,
                description: 'Unauthorized. User is not authorized to access this resource',
                type: dto_1.Unauthorized,
            }),
        ]), (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'BadRequest. The request could not be completed. This could be due to malformed query, validation error or incorrect / missing request fields',
        type: dto_1.BadRequest,
    }), (0, swagger_1.ApiResponse)({
        status: 500,
        description: 'Internal Server Error. An unexpected error occurred on the server',
        type: dto_1.InternalServerError,
    }));
}
//# sourceMappingURL=exception-decorator.js.map