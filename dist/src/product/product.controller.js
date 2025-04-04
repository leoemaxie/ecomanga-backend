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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const decorators_1 = require("../common/decorators");
const dto_1 = require("./dto");
const product_service_1 = require("./product.service");
const entities_1 = require("../entities");
const dto_2 = require("../common/dto");
const utils_1 = require("../common/utils");
let ProductController = class ProductController {
    productService;
    constructor(productService) {
        this.productService = productService;
    }
    create(user, createProductDto) {
        return this.productService.create(createProductDto, user);
    }
    update(id, userId, updateProductDto) {
        return this.productService.update(id, userId, updateProductDto);
    }
    updatePicture(id, userId, file) {
        return this.productService.updateProductImage(id, userId, file);
    }
    removePostImage(id, userId) {
        return this.productService.removeProductImage(id, userId);
    }
    findAll(userId, query) {
        return this.productService.findAll(query, userId);
    }
    findOne(id, userId) {
        return this.productService.findOne(id, userId);
    }
    remove(id, userId) {
        return this.productService.delete(id, userId);
    }
    removeAll(userId) {
        return this.productService.deleteAll(userId);
    }
};
exports.ProductController = ProductController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create a product' }),
    (0, decorators_1.ApiDataResponse)(dto_1.GetProductDto, { status: common_1.HttpStatus.CREATED }),
    openapi.ApiResponse({ status: 201, type: require("../entities/product.entity").Product }),
    __param(0, (0, decorators_1.User)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [entities_1.User, dto_1.CreateProductDto]),
    __metadata("design:returntype", void 0)
], ProductController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Update a product' }),
    (0, decorators_1.ApiDataResponse)(dto_1.GetProductDto),
    openapi.ApiResponse({ status: 200, type: require("../entities/product.entity").Product }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, decorators_1.User)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, dto_1.UpdateProductDto]),
    __metadata("design:returntype", void 0)
], ProductController.prototype, "update", null);
__decorate([
    (0, common_1.Put)(':id/image'),
    (0, decorators_1.FileUpload)({
        summary: 'Update a product image',
        description: 'Image (JPEG or PNG, max size: 2MB)',
    }),
    (0, decorators_1.ApiDataResponse)(dto_2.FileUploadResponseDto),
    openapi.ApiResponse({ status: 200, type: require("../common/dto/file-upload.dto").FileUploadResponseDto }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, decorators_1.User)('id')),
    __param(2, (0, common_1.UploadedFile)((0, utils_1.FileValidator)(/jpe?g|png/))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, Object]),
    __metadata("design:returntype", void 0)
], ProductController.prototype, "updatePicture", null);
__decorate([
    (0, common_1.Delete)(':id/image'),
    (0, decorators_1.NoContent)({
        summary: 'Delete a product image',
        description: 'Image deleted successfully',
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, decorators_1.User)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], ProductController.prototype, "removePostImage", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get all products' }),
    (0, decorators_1.ApiPaginatedResponse)(dto_1.ListProductDto),
    openapi.ApiResponse({ status: 200, type: [require("../entities/product.entity").Product] }),
    __param(0, (0, decorators_1.User)('id')),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, dto_1.ProductQueryDto]),
    __metadata("design:returntype", void 0)
], ProductController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get a product' }),
    (0, decorators_1.ApiDataResponse)(dto_1.GetProductDto),
    openapi.ApiResponse({ status: 200, type: require("../entities/product.entity").Product }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, decorators_1.User)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], ProductController.prototype, "findOne", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete a product' }),
    (0, decorators_1.NoContent)({
        summary: 'Delete a product',
        description: 'Product deleted successfully',
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, decorators_1.User)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], ProductController.prototype, "remove", null);
__decorate([
    (0, common_1.Delete)(),
    (0, swagger_1.ApiOperation)({ summary: 'Delete all products' }),
    (0, decorators_1.NoContent)({
        summary: 'Delete all products',
        description: 'Products deleted successfully',
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.User)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ProductController.prototype, "removeAll", null);
exports.ProductController = ProductController = __decorate([
    (0, common_1.Controller)('product'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, decorators_1.ApiException)(),
    __metadata("design:paramtypes", [product_service_1.ProductService])
], ProductController);
//# sourceMappingURL=product.controller.js.map