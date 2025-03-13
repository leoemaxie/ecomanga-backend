"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ProductController", {
    enumerable: true,
    get: function() {
        return ProductController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _express = require("express");
const _decorators = require("../common/decorators");
const _dto = require("./dto");
const _productservice = require("./product.service");
const _entities = require("../entities");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
function _ts_param(paramIndex, decorator) {
    return function(target, key) {
        decorator(target, key, paramIndex);
    };
}
let ProductController = class ProductController {
    create(user, createProductDto) {
        return this.productService.create(createProductDto, user);
    }
    update(id, userId, updateProductDto) {
        return this.productService.update(id, userId, updateProductDto);
    }
    findAll(req, userId, query) {
        return this.productService.findAll(req, query, userId);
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
    constructor(productService){
        this.productService = productService;
    }
};
_ts_decorate([
    (0, _common.Post)(),
    (0, _swagger.ApiOperation)({
        summary: 'Create a product'
    }),
    (0, _decorators.ApiDataResponse)(_dto.GetProductDto, {
        status: _common.HttpStatus.CREATED
    }),
    _ts_param(0, (0, _decorators.User)()),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _entities.User === "undefined" ? Object : _entities.User,
        typeof _dto.CreateProductDto === "undefined" ? Object : _dto.CreateProductDto
    ]),
    _ts_metadata("design:returntype", void 0)
], ProductController.prototype, "create", null);
_ts_decorate([
    (0, _common.Patch)(':id'),
    (0, _swagger.ApiOperation)({
        summary: 'Update a product'
    }),
    (0, _decorators.ApiDataResponse)(_dto.GetProductDto),
    _ts_param(0, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_param(1, (0, _decorators.User)('id')),
    _ts_param(2, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        Number,
        typeof _dto.UpdateProductDto === "undefined" ? Object : _dto.UpdateProductDto
    ]),
    _ts_metadata("design:returntype", void 0)
], ProductController.prototype, "update", null);
_ts_decorate([
    (0, _common.Get)(),
    (0, _swagger.ApiOperation)({
        summary: 'Get all products'
    }),
    (0, _decorators.ApiPaginatedResponse)(_dto.ListProductDto),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _decorators.User)('id')),
    _ts_param(2, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _express.Request === "undefined" ? Object : _express.Request,
        Number,
        typeof _dto.ProductQueryDto === "undefined" ? Object : _dto.ProductQueryDto
    ]),
    _ts_metadata("design:returntype", void 0)
], ProductController.prototype, "findAll", null);
_ts_decorate([
    (0, _common.Get)(':id'),
    (0, _swagger.ApiOperation)({
        summary: 'Get a product'
    }),
    (0, _decorators.ApiDataResponse)(_dto.GetProductDto),
    _ts_param(0, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_param(1, (0, _decorators.User)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], ProductController.prototype, "findOne", null);
_ts_decorate([
    (0, _common.Delete)(':id'),
    (0, _swagger.ApiOperation)({
        summary: 'Delete a product'
    }),
    (0, _decorators.NoContent)(),
    _ts_param(0, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_param(1, (0, _decorators.User)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], ProductController.prototype, "remove", null);
_ts_decorate([
    (0, _common.Delete)(),
    (0, _swagger.ApiOperation)({
        summary: 'Delete all products'
    }),
    (0, _decorators.NoContent)(),
    _ts_param(0, (0, _decorators.User)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], ProductController.prototype, "removeAll", null);
ProductController = _ts_decorate([
    (0, _common.Controller)('product'),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.ApiException)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _productservice.ProductService === "undefined" ? Object : _productservice.ProductService
    ])
], ProductController);

//# sourceMappingURL=product.controller.js.map