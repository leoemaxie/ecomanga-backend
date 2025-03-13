"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiDataResponse = ApiDataResponse;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const dto_1 = require("../dto");
function ApiDataResponse(model, options) {
    return (0, common_1.applyDecorators)((0, swagger_1.ApiExtraModels)(dto_1.MappedData, model), (0, swagger_1.ApiResponse)({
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
//# sourceMappingURL=data-response.decorator.js.map