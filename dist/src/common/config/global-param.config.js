"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getGlobalApiHeaders = getGlobalApiHeaders;
function getGlobalApiHeaders() {
    return [
        {
            in: 'header',
            name: 'x-rate-limit-limit',
            required: true,
            description: 'The number of requests allowed in the current time window.',
            schema: {
                type: 'integer',
                format: 'int32',
                default: 1500,
            },
        },
    ];
}
//# sourceMappingURL=global-param.config.js.map