"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListPostDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const get_post_dto_1 = require("./get-post.dto");
class ListPostDto extends (0, swagger_1.OmitType)(get_post_dto_1.GetPostDto, ['content']) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.ListPostDto = ListPostDto;
//# sourceMappingURL=list-post.dto.js.map