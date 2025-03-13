"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiPaginatedResponse = ApiPaginatedResponse;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const dto_1 = require("../dto");
function ApiPaginatedResponse(model, options) {
    return (0, common_1.applyDecorators)((0, swagger_1.ApiExtraModels)(dto_1.PaginatedResponseDto, model), (0, swagger_1.ApiResponse)({
        status: options?.status ?? 200,
        description: 'Successful response',
        schema: {
            allOf: [
                { $ref: (0, swagger_1.getSchemaPath)(dto_1.PaginatedResponseDto) },
                {
                    properties: {
                        data: {
                            type: 'array',
                            items: { $ref: (0, swagger_1.getSchemaPath)(model) },
                        },
                    },
                },
            ],
        },
    }));
}
//# sourceMappingURL=paginated-response.decorator.js.map