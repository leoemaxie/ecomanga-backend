"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CartController", {
    enumerable: true,
    get: function() {
        return CartController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _express = require("express");
const _decorators = require("../common/decorators");
const _dto = require("./dto");
const _cartservice = require("./cart.service");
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
let CartController = class CartController {
    create(user, createCartDto) {
        return this.cartService.create(createCartDto, user);
    }
    update(id, user, updateCartDto) {
        return this.cartService.update(id, user.id, updateCartDto);
    }
    findAll(req, userId, query) {
        return this.cartService.findAll(req, query, userId);
    }
    findOne(id, userId) {
        return this.cartService.getOne(id, userId);
    }
    remove(id, userId) {
        return this.cartService.delete(id, userId);
    }
    removeAll(userId) {
        return this.cartService.deleteAll(userId);
    }
    constructor(cartService){
        this.cartService = cartService;
    }
};
_ts_decorate([
    (0, _common.Post)(),
    (0, _swagger.ApiOperation)({
        summary: 'Create a cart'
    }),
    (0, _decorators.ApiDataResponse)(_dto.GetCartDto, {
        status: _common.HttpStatus.CREATED
    }),
    _ts_param(0, (0, _decorators.User)()),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _entities.User === "undefined" ? Object : _entities.User,
        typeof _dto.CreateCartDto === "undefined" ? Object : _dto.CreateCartDto
    ]),
    _ts_metadata("design:returntype", void 0)
], CartController.prototype, "create", null);
_ts_decorate([
    (0, _common.Patch)(':id'),
    (0, _swagger.ApiOperation)({
        summary: 'Update a cart'
    }),
    (0, _decorators.ApiDataResponse)(_dto.GetCartDto),
    _ts_param(0, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_param(1, (0, _decorators.User)()),
    _ts_param(2, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        typeof _entities.User === "undefined" ? Object : _entities.User,
        typeof _dto.UpdateCartDto === "undefined" ? Object : _dto.UpdateCartDto
    ]),
    _ts_metadata("design:returntype", void 0)
], CartController.prototype, "update", null);
_ts_decorate([
    (0, _common.Get)(),
    (0, _swagger.ApiOperation)({
        summary: 'Get all carts'
    }),
    (0, _decorators.ApiPaginatedResponse)(_dto.ListCartDto),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _decorators.User)('id')),
    _ts_param(2, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _express.Request === "undefined" ? Object : _express.Request,
        Number,
        typeof _dto.CartQueryDto === "undefined" ? Object : _dto.CartQueryDto
    ]),
    _ts_metadata("design:returntype", void 0)
], CartController.prototype, "findAll", null);
_ts_decorate([
    (0, _common.Get)(':id'),
    (0, _swagger.ApiOperation)({
        summary: 'Get a cart'
    }),
    _ts_param(0, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_param(1, (0, _decorators.User)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], CartController.prototype, "findOne", null);
_ts_decorate([
    (0, _common.Delete)(':id'),
    (0, _swagger.ApiOperation)({
        summary: 'Delete a cart'
    }),
    (0, _decorators.NoContent)({
        summary: 'Delete a cart',
        description: 'Cart deleted successfully'
    }),
    _ts_param(0, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_param(1, (0, _decorators.User)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], CartController.prototype, "remove", null);
_ts_decorate([
    (0, _common.Delete)(),
    (0, _swagger.ApiOperation)({
        summary: 'Delete all carts'
    }),
    (0, _decorators.NoContent)({
        summary: 'Delete all carts',
        description: 'Carts deleted successfully'
    }),
    _ts_param(0, (0, _decorators.User)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], CartController.prototype, "removeAll", null);
CartController = _ts_decorate([
    (0, _common.Controller)('cart'),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.ApiException)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _cartservice.CartService === "undefined" ? Object : _cartservice.CartService
    ])
], CartController);

//# sourceMappingURL=cart.controller.js.map