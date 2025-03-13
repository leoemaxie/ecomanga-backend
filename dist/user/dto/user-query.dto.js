"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "UserQueryDto", {
    enumerable: true,
    get: function() {
        return UserQueryDto;
    }
});
const _classvalidator = require("class-validator");
const _dto = require("../../common/dto");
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
let UserQueryDto = class UserQueryDto extends _dto.SearchQueryDto {
};
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsEnum)(_constants.Role),
    _ts_metadata("design:type", typeof _constants.Role === "undefined" ? Object : _constants.Role)
], UserQueryDto.prototype, "role", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], UserQueryDto.prototype, "isVerified", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsEnum)(_constants.Gender),
    _ts_metadata("design:type", typeof _constants.Gender === "undefined" ? Object : _constants.Gender)
], UserQueryDto.prototype, "gender", void 0);

//# sourceMappingURL=user-query.dto.js.map