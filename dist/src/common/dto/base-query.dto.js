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
class BaseQueryDto extends pagination_dto_1.PaginationQueryDto {
    sort;
    group;
    static _OPENAPI_METADATA_FACTORY() {
        return { sort: { required: false, type: () => String, pattern: "/^[a-zA-Z]+[a-zA-Z0-9_]*:(asc|desc)$/" }, group: { required: false, type: () => String } };
    }
}
exports.BaseQueryDto = BaseQueryDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Sort by field in format: field:asc|desc where field is a column name and must be alphanumeric and start with a letter',
        example: 'createdAt:asc',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^[a-zA-Z]+[a-zA-Z0-9_]*:(asc|desc)$/, {
        message: 'Sort must be in format: field:asc|desc',
    }),
    __metadata("design:type", String)
], BaseQueryDto.prototype, "sort", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsAlpha)(),
    __metadata("design:type", String)
], BaseQueryDto.prototype, "group", void 0);
//# sourceMappingURL=base-query.dto.js.map