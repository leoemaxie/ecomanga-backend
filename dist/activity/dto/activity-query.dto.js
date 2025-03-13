"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    DeleteActivityQueryDto: function() {
        return DeleteActivityQueryDto;
    },
    GetActivityQueryDto: function() {
        return GetActivityQueryDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classvalidator = require("class-validator");
const _constants = require("../../common/constants");
const _dto = require("../../common/dto");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
let GetActivityQueryDto = class GetActivityQueryDto extends _dto.BaseQueryDto {
};
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsAlpha)(),
    _ts_metadata("design:type", String)
], GetActivityQueryDto.prototype, "name", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsEnum)(_constants.Priority),
    _ts_metadata("design:type", typeof _constants.Priority === "undefined" ? Object : _constants.Priority)
], GetActivityQueryDto.prototype, "priority", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsDate)(),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], GetActivityQueryDto.prototype, "date", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsEnum)(_constants.TimePeriod),
    _ts_metadata("design:type", typeof _constants.TimePeriod === "undefined" ? Object : _constants.TimePeriod)
], GetActivityQueryDto.prototype, "period", void 0);
let DeleteActivityQueryDto = class DeleteActivityQueryDto extends (0, _swagger.PickType)(GetActivityQueryDto, [
    'period',
    'priority'
]) {
};

//# sourceMappingURL=activity-query.dto.js.map