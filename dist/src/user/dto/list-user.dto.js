"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListUserDto = void 0;
const openapi = require("@nestjs/swagger");
class ListUserDto {
    username;
    firstName;
    lastName;
    role;
    gender;
    static _OPENAPI_METADATA_FACTORY() {
        return { username: { required: true, type: () => String }, firstName: { required: true, type: () => String }, lastName: { required: true, type: () => String }, role: { required: true, enum: require("../../common/constants/index").Role }, gender: { required: true, enum: require("../../common/constants/index").Gender } };
    }
}
exports.ListUserDto = ListUserDto;
//# sourceMappingURL=list-user.dto.js.map