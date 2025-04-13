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
exports.Cart = void 0;
const openapi = require("@nestjs/swagger");
const core_1 = require("@mikro-orm/core");
const base_entity_1 = require("./base.entity");
const user_entity_1 = require("./user.entity");
const product_entity_1 = require("./product.entity");
const constants_1 = require("../common/constants");
let Cart = class Cart extends base_entity_1.Base {
    quantity;
    totalPrice;
    status;
    user;
    products = new core_1.Collection(this);
    total() {
        return this.products.getItems().reduce((acc, product) => {
            return acc + product.price;
        }, 0);
    }
    constructor(partial) {
        super();
        this.totalPrice = this.total();
        Object.assign(this, partial);
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { quantity: { required: true, type: () => Number }, totalPrice: { required: false, type: () => Number }, status: { required: true, enum: require("../common/constants/index").CartStatus }, user: { required: true, type: () => require("./user.entity").User }, products: { required: true, type: () => Object, default: new core_1.Collection(this) } };
    }
};
exports.Cart = Cart;
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", Number)
], Cart.prototype, "quantity", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", Number)
], Cart.prototype, "totalPrice", void 0);
__decorate([
    (0, core_1.Enum)(),
    __metadata("design:type", String)
], Cart.prototype, "status", void 0);
__decorate([
    (0, core_1.OneToOne)(),
    __metadata("design:type", user_entity_1.User)
], Cart.prototype, "user", void 0);
__decorate([
    (0, core_1.ManyToMany)(() => product_entity_1.Product, (product) => product.carts, { owner: true }),
    __metadata("design:type", Object)
], Cart.prototype, "products", void 0);
exports.Cart = Cart = __decorate([
    (0, core_1.Entity)(),
    __metadata("design:paramtypes", [Object])
], Cart);
//# sourceMappingURL=cart.entity.js.map