"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiPaginatedResponse = ApiPaginatedResponse;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const dto_1 = require("../dto");
const data_response_decorator_1 = require("./data-response.decorator");
function ApiPaginatedResponse(model, options) {
    return (0, common_1.applyDecorators)((0, swagger_1.ApiExtraModels)(dto_1.PaginatedResponseDto, model), (0, data_response_decorator_1.ResponseHeaders)(), (0, swagger_1.ApiResponse)({
        headers: {
            'X-Total-Count': {
                description: 'Total number of items',
                schema: {
                    type: 'integer',
                    format: 'int32',
                },
            },
            'X-Total-Pages': {
                description: 'Total number of pages',
                schema: {
                    type: 'integer',
                    format: 'int32',
                },
            },
            'X-Current-Page': {
                description: 'Current page number',
                schema: {
                    type: 'integer',
                    format: 'int32',
                },
            },
            'X-Per-Page': {
                description: 'Number of items per page',
                schema: {
                    type: 'integer',
                    format: 'int32',
                },
            },
            'X-Has-Next': {
                description: 'Indicates if there is a next page',
                schema: {
                    type: 'boolean',
                },
            },
            'X-Has-Previous': {
                description: 'Indicates if there is a previous page',
                schema: {
                    type: 'boolean',
                },
            },
            'Link': {
                description: 'Pagination links',
                schema: {
                    type: 'string',
                    example: '<https://api.example.com/v1/resource?page=1&limit=10>; rel="first", <https://api.example.com/v1/resource?page=2&limit=10>; rel="next", <https://api.example.com/v1/resource?page=5&limit=10>; rel="last"',
                },
            },
        },
    }), (0, swagger_1.ApiResponse)({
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