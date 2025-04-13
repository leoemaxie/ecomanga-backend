"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetPostDto = void 0;
const openapi = require("@nestjs/swagger");
const list_post_dto_1 = require("./list-post.dto");
class GetPostDto extends list_post_dto_1.ListPostDto {
    content;
    static _OPENAPI_METADATA_FACTORY() {
        return { content: { required: true, type: () => String } };
    }
}
exports.GetPostDto = GetPostDto;
//# sourceMappingURL=get-post.dto.js.map