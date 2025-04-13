"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiDataResponse = ApiDataResponse;
exports.ResponseHeaders = ResponseHeaders;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const dto_1 = require("../dto");
function ApiDataResponse(model, options) {
    return (0, common_1.applyDecorators)((0, swagger_1.ApiExtraModels)(dto_1.MappedData, model), ResponseHeaders(), (0, swagger_1.ApiResponse)({
        status: options?.status ?? 200,
        description: 'Successful response',
        schema: {
            allOf: [
                { $ref: (0, swagger_1.getSchemaPath)(dto_1.MappedData) },
                {
                    properties: {
                        data: { $ref: (0, swagger_1.getSchemaPath)(model) },
                    },
                },
            ],
        },
    }));
}
function ResponseHeaders() {
    return (0, swagger_1.ApiResponse)({
        headers: {
            'x-rate-limit-limit': {
                required: true,
                description: 'The number of requests allowed in the current time window.',
                schema: {
                    type: 'integer',
                    format: 'int32',
                    default: 1500,
                },
            },
            'x-rate-limit-remaining': {
                required: true,
                description: 'The number of requests remaining in the current time window.',
                schema: {
                    type: 'integer',
                    format: 'int32',
                    default: 1499,
                },
            },
            'x-rate-limit-reset': {
                required: true,
                description: 'The time at which the current rate limit window resets.',
                schema: {
                    type: 'integer',
                    format: 'int32',
                    default: Math.floor(Date.now() / 1000) + 3600,
                },
            },
        },
    });
}
//# sourceMappingURL=data-response.decorator.js.map