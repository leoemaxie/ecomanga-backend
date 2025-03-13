"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "UpdateUserDto", {
    enumerable: true,
    get: function() {
        return UpdateUserDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classvalidator = require("class-validator");
const _createuserdto = require("./create-user.dto");
const _constants = require("../../common/constants");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
let UpdateUserDto = class UpdateUserDto extends (0, _swagger.PartialType)((0, _swagger.OmitType)(_createuserdto.CreateUserDto, [
    'password',
    'email'
])) {
};
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsDate)(),
    (0, _classvalidator.MinDate)(new Date(new Date().setFullYear(new Date().getFullYear() - 13)), {
        message: 'You must be at least 13 years old to register'
    }),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], UpdateUserDto.prototype, "dob", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsEnum)(_constants.Gender),
    _ts_metadata("design:type", typeof _constants.Gender === "undefined" ? Object : _constants.Gender)
], UpdateUserDto.prototype, "gender", void 0);

//# sourceMappingURL=update-user.dto.js.map