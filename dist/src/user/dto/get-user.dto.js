"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetUserDto = void 0;
const openapi = require("@nestjs/swagger");
class GetUserDto {
    username;
    firstName;
    lastName;
    picture;
    role;
    gender;
    joinedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { username: { required: true, type: () => String }, firstName: { required: true, type: () => String }, lastName: { required: true, type: () => String }, picture: { required: true, type: () => String }, role: { required: true, enum: require("../../common/constants/index").Role }, gender: { required: true, enum: require("../../common/constants/index").Gender }, joinedAt: { required: true, type: () => Date } };
    }
}
exports.GetUserDto = GetUserDto;
//# sourceMappingURL=get-user.dto.js.map