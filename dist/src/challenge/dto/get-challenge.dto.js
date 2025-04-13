"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetChallengeDto = void 0;
const openapi = require("@nestjs/swagger");
class GetChallengeDto {
    name;
    description;
    image;
    points;
    creator;
    createdAt;
    updatedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { name: { required: true, type: () => String }, description: { required: true, type: () => String }, image: { required: true, type: () => String }, points: { required: true, type: () => Number }, creator: { required: true, type: () => String }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date } };
    }
}
exports.GetChallengeDto = GetChallengeDto;
//# sourceMappingURL=get-challenge.dto.js.map