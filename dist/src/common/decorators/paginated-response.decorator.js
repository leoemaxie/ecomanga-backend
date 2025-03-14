"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiPaginatedResponse = ApiPaginatedResponse;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const dto_1 = require("../dto");
const data_response_decorator_1 = require("./data-response.decorator");
function ApiPaginatedResponse(model, options) {
    return (0, common_1.applyDecorators)((0, swagger_1.ApiExtraModels)(dto_1.PaginatedResponseDto, model), (0, data_response_decorator_1.ResponseHeaders)(), (0, swagger_1.ApiHeaders)([
        {
            name: 'X-Total-Count',
            required: true,
            schema: {
                type: 'integer',
                format: 'int32',
            },
        },
        {
            name: 'X-Total-Pages',
            required: true,
            schema: {
                type: 'integer',
                format: 'int32',
            },
        },
        {
            name: 'X-Current-Page',
            required: true,
            schema: {
                type: 'integer',
                format: 'int32',
            },
        },
        {
            name: 'X-Per-Page',
            required: true,
            schema: {
                type: 'integer',
                format: 'int32',
            },
        },
        {
            name: 'X-Has-Next',
            required: true,
            schema: {
                type: 'boolean',
            },
        },
        {
            name: 'X-Has-Previous',
            required: true,
            schema: {
                type: 'boolean',
            },
        },
        {
            name: 'Link',
            required: true,
            schema: {
                type: 'string',
                example: '<https://api.example.com/v1/resource?page=1&limit=10>; rel="first", <https://api.example.com/v1/resource?page=2&limit=10>; rel="next", <https://api.example.com/v1/resource?page=5&limit=10>; rel="last"',
            },
        },
    ]), (0, swagger_1.ApiResponse)({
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