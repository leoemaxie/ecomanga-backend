"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListCommentDto = void 0;
const openapi = require("@nestjs/swagger");
class ListCommentDto {
    targetId;
    parentId;
    reactionType;
    user;
    content;
    createdAt;
    updatedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { targetId: { required: true, type: () => String }, parentId: { required: true, type: () => String }, reactionType: { required: true, enum: require("../../../common/constants/index").ReactionType }, user: { required: true, type: () => String }, content: { required: true, type: () => String }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date } };
    }
}
exports.ListCommentDto = ListCommentDto;
//# sourceMappingURL=list-comment.dto.js.map