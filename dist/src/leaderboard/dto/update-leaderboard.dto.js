"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateLeaderboardDto = void 0;
const openapi = require("@nestjs/swagger");
const mapped_types_1 = require("@nestjs/mapped-types");
const create_leaderboard_dto_1 = require("./create-leaderboard.dto");
class UpdateLeaderboardDto extends (0, mapped_types_1.PartialType)(create_leaderboard_dto_1.CreateLeaderboardDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateLeaderboardDto = UpdateLeaderboardDto;
//# sourceMappingURL=update-leaderboard.dto.js.map