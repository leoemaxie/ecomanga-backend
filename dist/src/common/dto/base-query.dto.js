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
exports.BaseQueryDto = void 0;
const openapi = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const pagination_dto_1 = require("./pagination.dto");
const class_transformer_1 = require("class-transformer");
class BaseQueryDto extends pagination_dto_1.PaginationQueryDto {
    sort;
    from;
    to;
    lastDays;
    fromTime;
    toTime;
    dateField = 'createdAt';
    group;
    static _OPENAPI_METADATA_FACTORY() {
        return { sort: { required: false, type: () => String, pattern: "/^(-?[a-zA-Z][a-zA-Z0-9_]*)(,(-?[a-zA-Z][a-zA-Z0-9_]*))*$/" }, from: { required: false, type: () => String }, to: { required: false, type: () => String }, lastDays: { required: false, type: () => Number, minimum: 1 }, fromTime: { required: false, type: () => String, pattern: "/^([0-1][1-9]|2[0-3]):([0-5][0-9]):([0-5][0-9])$/" }, toTime: { required: false, type: () => String, pattern: "/^([0-1][1-9]|2[0-3]):([0-5][0-9]):([0-5][0-9])$/" }, dateField: { required: false, type: () => String, default: "createdAt", enum: ['createdAt', 'updatedAt'] }, group: { required: false, type: () => String } };
    }
}
exports.BaseQueryDto = BaseQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^(-?[a-zA-Z][a-zA-Z0-9_]*)(,(-?[a-zA-Z][a-zA-Z0-9_]*))*$/, {
        message: 'sort must be in format: -field1,field2,-field3',
    }),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Sort by field in format: -field1,field2 where field is a column name and must be alphanumeric and start with a letter',
        example: '-createdAt,name',
    }),
    __metadata("design:type", String)
], BaseQueryDto.prototype, "sort", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsISO8601)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Start date. Filter by date range in format: YYYY-MM-DD',
        example: '2023-01-01',
    }),
    __metadata("design:type", String)
], BaseQueryDto.prototype, "from", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsISO8601)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'End date. Filter by date range in format: YYYY-MM-DD.',
        example: '2023-01-09',
    }),
    __metadata("design:type", String)
], BaseQueryDto.prototype, "to", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsPositive)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Filter by relative date range. That is number of days from today. Overrides from and to.',
        example: 7,
    }),
    __metadata("design:type", Number)
], BaseQueryDto.prototype, "lastDays", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^([0-1][1-9]|2[0-3]):([0-5][0-9]):([0-5][0-9])$/, {
        message: 'fromTime must be in format: HH:mm:ss',
    }),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Start time. Filter by time range in format: HH:mm:ss. 24h format',
        example: '09:36:00',
    }),
    __metadata("design:type", String)
], BaseQueryDto.prototype, "fromTime", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^([0-1][1-9]|2[0-3]):([0-5][0-9]):([0-5][0-9])$/, {
        message: 'toTime must be in the format: HH:mm:ss',
    }),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'End time. Filter by time range in format: HH:mm:ss. 24h format',
        example: '19:36:00',
    }),
    __metadata("design:type", String)
], BaseQueryDto.prototype, "toTime", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['createdAt', 'updatedAt']),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Date field to filter by. Must be one of: createdAt, updatedAt',
        example: 'createdAt',
        default: 'createdAt',
    }),
    __metadata("design:type", String)
], BaseQueryDto.prototype, "dateField", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsAlpha)(),
    __metadata("design:type", String)
], BaseQueryDto.prototype, "group", void 0);
//# sourceMappingURL=base-query.dto.js.map