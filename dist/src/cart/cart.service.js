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
exports.CartService = void 0;
const common_1 = require("@nestjs/common");
const postgresql_1 = require("@mikro-orm/postgresql");
const services_1 = require("../common/services");
const entities_1 = require("../entities");
let CartService = class CartService {
    em;
    hs;
    constructor(em, hs) {
        this.em = em;
        this.hs = hs;
    }
    async create(dto, user) {
        const cart = new entities_1.Cart({ ...dto, user });
        await this.em.persistAndFlush(cart);
        return cart;
    }
    async update(id, userId, dto) {
        const cart = await this.em.findOneOrFail(entities_1.Cart, { id, user: userId });
        this.em.assign(cart, dto);
        await this.em.persistAndFlush(cart);
        return cart;
    }
    async getOne(id, userId) {
        const cart = await this.em.findOneOrFail(entities_1.Cart, { id, user: userId });
        return cart;
    }
    async findAll(req, query, userId) {
        const carts = await this.em.find(entities_1.Cart, {
            ...query,
            user: userId,
        });
        return carts;
    }
    async delete(id, userId) {
        const cart = await this.em.findOneOrFail(entities_1.Cart, { id, user: userId });
        await this.em.removeAndFlush(cart);
    }
    async deleteAll(userId) {
        await this.em.nativeDelete(entities_1.Cart, { user: userId });
    }
};
exports.CartService = CartService;
exports.CartService = CartService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager,
        services_1.HelperService])
], CartService);
//# sourceMappingURL=cart.service.js.map