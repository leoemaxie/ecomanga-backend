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
exports.Product = void 0;
const openapi = require("@nestjs/swagger");
const core_1 = require("@mikro-orm/core");
const base_entity_1 = require("./base.entity");
const cart_entity_1 = require("./cart.entity");
const user_entity_1 = require("./user.entity");
let Product = class Product extends base_entity_1.Base {
    name;
    description;
    price;
    image;
    category;
    stock;
    rating;
    seller;
    carts = new core_1.Collection(this);
    constructor(partial) {
        super();
        Object.assign(this, partial);
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { name: { required: true, type: () => String }, description: { required: true, type: () => String }, price: { required: true, type: () => Number }, image: { required: false, type: () => String }, category: { required: true, type: () => String }, stock: { required: true, type: () => Number }, rating: { required: false, type: () => Number }, seller: { required: true, type: () => require("./user.entity").User }, carts: { required: true, type: () => Object, default: new core_1.Collection(this) } };
    }
};
exports.Product = Product;
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", String)
], Product.prototype, "name", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", String)
], Product.prototype, "description", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", Number)
], Product.prototype, "price", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", String)
], Product.prototype, "image", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", String)
], Product.prototype, "category", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", Number)
], Product.prototype, "stock", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", Number)
], Product.prototype, "rating", void 0);
__decorate([
    (0, core_1.ManyToOne)({ serializer: (value) => value.userId }),
    __metadata("design:type", user_entity_1.User)
], Product.prototype, "seller", void 0);
__decorate([
    (0, core_1.ManyToMany)(() => cart_entity_1.Cart, (cart) => cart.products, { hidden: true }),
    __metadata("design:type", Object)
], Product.prototype, "carts", void 0);
exports.Product = Product = __decorate([
    (0, core_1.Entity)(),
    __metadata("design:paramtypes", [Object])
], Product);
//# sourceMappingURL=product.entity.js.map