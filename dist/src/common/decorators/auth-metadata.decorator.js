"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Public = void 0;
const common_1 = require("@nestjs/common");
const Public = (...args) => (0, common_1.SetMetadata)('isPublic', args);
exports.Public = Public;
//# sourceMappingURL=auth-metadata.decorator.js.map