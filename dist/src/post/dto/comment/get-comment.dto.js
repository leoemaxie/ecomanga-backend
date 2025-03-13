"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetCommentDto = void 0;
const openapi = require("@nestjs/swagger");
class GetCommentDto {
    id;
    userId;
    postId;
    comment;
    createdAt;
    updatedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Number }, userId: { required: true, type: () => Number }, postId: { required: true, type: () => Number }, comment: { required: true, type: () => String }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date } };
    }
}
exports.GetCommentDto = GetCommentDto;
//# sourceMappingURL=get-comment.dto.js.map