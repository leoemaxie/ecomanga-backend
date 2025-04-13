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
exports.PaginatedResponseDto = exports.Pagination = exports.PaginationQueryDto = void 0;
const openapi = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
class PaginationQueryDto {
    page;
    offset;
    limit = 50;
    static _OPENAPI_METADATA_FACTORY() {
        return { page: { required: false, type: () => Number, minimum: 1 }, offset: { required: false, type: () => Number, minimum: 1 }, limit: { required: false, type: () => Number, default: 50, minimum: 10, maximum: 100 } };
    }
}
exports.PaginationQueryDto = PaginationQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsPositive)(),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], PaginationQueryDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsPositive)(),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], PaginationQueryDto.prototype, "offset", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Min)(10),
    (0, class_validator_1.Max)(100),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], PaginationQueryDto.prototype, "limit", void 0);
class Pagination {
    page;
    limit;
    total;
    totalPages;
    hasPrevPage;
    hasNextPage;
    links;
    static _OPENAPI_METADATA_FACTORY() {
        return { page: { required: true, type: () => Number, description: "The current page number" }, limit: { required: true, type: () => Number, description: "Number of items per page" }, total: { required: true, type: () => Number, description: "Total number of items" }, totalPages: { required: true, type: () => Number, description: "Total number of pages" }, hasPrevPage: { required: true, type: () => Boolean, description: "True if there is a previous page" }, hasNextPage: { required: true, type: () => Boolean, description: "True if there is a next page" }, links: { required: true, type: () => ({ self: { required: true, type: () => String }, first: { required: true, type: () => String }, prev: { required: true, type: () => String }, next: { required: true, type: () => String }, last: { required: true, type: () => String } }), description: "Links to navigate to the first, last, previous and next pages" } };
    }
}
exports.Pagination = Pagination;
class PaginatedResponseDto {
    data;
    pagination;
    static _OPENAPI_METADATA_FACTORY() {
        return { data: { required: true }, pagination: { required: true, type: () => require("./pagination.dto").Pagination } };
    }
}
exports.PaginatedResponseDto = PaginatedResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The Data to be returned',
    }),
    __metadata("design:type", Array)
], PaginatedResponseDto.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The Pagination information',
        type: Pagination,
    }),
    __metadata("design:type", Pagination)
], PaginatedResponseDto.prototype, "pagination", void 0);
//# sourceMappingURL=pagination.dto.js.map