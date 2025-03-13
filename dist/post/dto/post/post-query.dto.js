"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PostQueryDto", {
    enumerable: true,
    get: function() {
        return PostQueryDto;
    }
});
const _classvalidator = require("class-validator");
const _dto = require("../../../common/dto");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
let PostQueryDto = class PostQueryDto extends _dto.BaseQueryDto {
};
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    _ts_metadata("design:type", String)
], PostQueryDto.prototype, "author", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsDate)(),
    (0, _classvalidator.MinDate)(new Date('2025-01-01')),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], PostQueryDto.prototype, "date", void 0);

//# sourceMappingURL=post-query.dto.js.map