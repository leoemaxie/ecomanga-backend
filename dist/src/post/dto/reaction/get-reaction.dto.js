"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetReactionDto = void 0;
const openapi = require("@nestjs/swagger");
const list_reaction_dto_1 = require("./list-reaction.dto");
class GetReactionDto extends list_reaction_dto_1.ListReactionDto {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.GetReactionDto = GetReactionDto;
//# sourceMappingURL=get-reaction.dto.js.map