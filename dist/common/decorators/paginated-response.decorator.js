"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ApiPaginatedResponse", {
    enumerable: true,
    get: function() {
        return ApiPaginatedResponse;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _dto = require("../dto");
function ApiPaginatedResponse(model, options) {
    return (0, _common.applyDecorators)((0, _swagger.ApiExtraModels)(_dto.PaginatedResponseDto, model), (0, _swagger.ApiResponse)({
        status: options?.status ?? 200,
        description: 'Successful response',
        schema: {
            allOf: [
                {
                    $ref: (0, _swagger.getSchemaPath)(_dto.PaginatedResponseDto)
                },
                {
                    properties: {
                        data: {
                            type: 'array',
                            items: {
                                $ref: (0, _swagger.getSchemaPath)(model)
                            }
                        }
                    }
                }
            ]
        }
    }));
}

//# sourceMappingURL=paginated-response.decorator.js.map