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
exports.CartController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const decorators_1 = require("../common/decorators");
const dto_1 = require("./dto");
const cart_service_1 = require("./cart.service");
const entities_1 = require("../entities");
let CartController = class CartController {
    cartService;
    constructor(cartService) {
        this.cartService = cartService;
    }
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
};
exports.CartController = CartController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create a cart' }),
    (0, decorators_1.ApiDataResponse)(dto_1.GetCartDto, { status: common_1.HttpStatus.CREATED }),
    openapi.ApiResponse({ status: 201, type: require("../entities/cart.entity").Cart }),
    __param(0, (0, decorators_1.User)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [entities_1.User, dto_1.CreateCartDto]),
    __metadata("design:returntype", void 0)
], CartController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Update a cart' }),
    (0, decorators_1.ApiDataResponse)(dto_1.GetCartDto),
    openapi.ApiResponse({ status: 200, type: require("../entities/cart.entity").Cart }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, decorators_1.User)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, entities_1.User,
        dto_1.UpdateCartDto]),
    __metadata("design:returntype", void 0)
], CartController.prototype, "update", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get all carts' }),
    (0, decorators_1.ApiPaginatedResponse)(dto_1.ListCartDto),
    openapi.ApiResponse({ status: 200, type: [require("../entities/cart.entity").Cart] }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, decorators_1.User)('id')),
    __param(2, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number, dto_1.CartQueryDto]),
    __metadata("design:returntype", void 0)
], CartController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get a cart' }),
    (0, decorators_1.ApiDataResponse)(dto_1.GetCartDto),
    openapi.ApiResponse({ status: 200, type: require("../entities/cart.entity").Cart }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, decorators_1.User)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], CartController.prototype, "findOne", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete a cart' }),
    (0, decorators_1.NoContent)({
        summary: 'Delete a cart',
        description: 'Cart deleted successfully',
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, decorators_1.User)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], CartController.prototype, "remove", null);
__decorate([
    (0, common_1.Delete)(),
    (0, swagger_1.ApiOperation)({ summary: 'Delete all carts' }),
    (0, decorators_1.NoContent)({
        summary: 'Delete all carts',
        description: 'Carts deleted successfully',
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.User)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], CartController.prototype, "removeAll", null);
exports.CartController = CartController = __decorate([
    (0, common_1.Controller)('cart'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, decorators_1.ApiException)(),
    __metadata("design:paramtypes", [cart_service_1.CartService])
], CartController);
//# sourceMappingURL=cart.controller.js.map