"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeleteActivityQueryDto = exports.GetActivityQueryDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const constants_1 = require("../../common/constants");
const dto_1 = require("../../common/dto");
class GetActivityQueryDto extends dto_1.BaseQueryDto {
    name;
    priority;
    createdAt;
    period;
    static _OPENAPI_METADATA_FACTORY() {
        return { name: { required: false, type: () => String }, priority: { required: false, enum: require("../../common/constants/index").Priority }, createdAt: { required: false, type: () => Date }, period: { required: false, enum: require("../../common/constants/filter").TimePeriod } };
    }
}
exports.GetActivityQueryDto = GetActivityQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsAlpha)(),
    __metadata("design:type", String)
], GetActivityQueryDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(constants_1.Priority),
    __metadata("design:type", String)
], GetActivityQueryDto.prototype, "priority", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDate)(),
    __metadata("design:type", Date)
], GetActivityQueryDto.prototype, "createdAt", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(constants_1.TimePeriod),
    __metadata("design:type", String)
], GetActivityQueryDto.prototype, "period", void 0);
class DeleteActivityQueryDto extends (0, swagger_1.PickType)(GetActivityQueryDto, [
    'period',
    'priority',
]) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.DeleteActivityQueryDto = DeleteActivityQueryDto;
//# sourceMappingURL=activity-query.dto.js.map