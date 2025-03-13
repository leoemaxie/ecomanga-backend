"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ApiDataResponse", {
    enumerable: true,
    get: function() {
        return ApiDataResponse;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _dto = require("../dto");
function ApiDataResponse(model, options) {
    return (0, _common.applyDecorators)((0, _swagger.ApiExtraModels)(_dto.MappedData, model), (0, _swagger.ApiResponse)({
        status: options?.status ?? 200,
        description: 'Successful response',
        schema: {
            allOf: [
                {
                    $ref: (0, _swagger.getSchemaPath)(_dto.MappedData)
                },
                {
                    properties: {
                        data: {
                            $ref: (0, _swagger.getSchemaPath)(model)
                        }
                    }
                }
            ]
        }
    }));
}

//# sourceMappingURL=data-response.decorator.js.map