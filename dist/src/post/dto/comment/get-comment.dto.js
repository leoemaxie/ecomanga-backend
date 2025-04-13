"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetCommentDto = void 0;
const openapi = require("@nestjs/swagger");
const list_comment_dto_1 = require("./list-comment.dto");
class GetCommentDto extends list_comment_dto_1.ListCommentDto {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.GetCommentDto = GetCommentDto;
//# sourceMappingURL=get-comment.dto.js.map