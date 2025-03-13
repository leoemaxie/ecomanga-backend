"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "Public", {
    enumerable: true,
    get: function() {
        return Public;
    }
});
const _common = require("@nestjs/common");
const Public = (...args)=>(0, _common.SetMetadata)('isPublic', args);

//# sourceMappingURL=auth-metadata.decorator.js.map