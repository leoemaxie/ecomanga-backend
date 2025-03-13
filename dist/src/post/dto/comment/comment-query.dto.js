"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentQueryDto = void 0;
const openapi = require("@nestjs/swagger");
const dto_1 = require("../../../common/dto");
class CommentQueryDto extends dto_1.BaseQueryDto {
    postId;
    static _OPENAPI_METADATA_FACTORY() {
        return { postId: { required: true, type: () => String } };
    }
}
exports.CommentQueryDto = CommentQueryDto;
//# sourceMappingURL=comment-query.dto.js.map