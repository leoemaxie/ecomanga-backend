"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListCommentDto = void 0;
const openapi = require("@nestjs/swagger");
class ListCommentDto {
    postId;
    reactionType;
    static _OPENAPI_METADATA_FACTORY() {
        return { postId: { required: true, type: () => String }, reactionType: { required: true, enum: require("../../../common/constants/index").ReactionType } };
    }
}
exports.ListCommentDto = ListCommentDto;
//# sourceMappingURL=list-comment.dto.js.map