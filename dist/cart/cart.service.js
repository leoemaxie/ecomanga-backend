"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CartService", {
    enumerable: true,
    get: function() {
        return CartService;
    }
});
const _common = require("@nestjs/common");
const _postgresql = require("@mikro-orm/postgresql");
const _services = require("../common/services");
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
let CartService = class CartService {
    async create(dto, user) {
        const cart = new _entities.Cart({
            ...dto,
            user
        });
        await this.em.persistAndFlush(cart);
        return cart;
    }
    async update(id, userId, dto) {
        const cart = await this.em.findOneOrFail(_entities.Cart, {
            id,
            user: userId
        });
        this.em.assign(cart, dto);
        await this.em.persistAndFlush(cart);
        return cart;
    }
    async getOne(id, userId) {
        const cart = await this.em.findOneOrFail(_entities.Cart, {
            id,
            user: userId
        });
        return cart;
    }
    async findAll(req, query, userId) {
        const carts = await this.em.find(_entities.Cart, {
            ...query,
            user: userId
        });
        return carts;
    }
    async delete(id, userId) {
        const cart = await this.em.findOneOrFail(_entities.Cart, {
            id,
            user: userId
        });
        await this.em.removeAndFlush(cart);
    }
    async deleteAll(userId) {
        await this.em.nativeDelete(_entities.Cart, {
            user: userId
        });
    }
    constructor(em, hs){
        this.em = em;
        this.hs = hs;
    }
};
CartService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _postgresql.EntityManager === "undefined" ? Object : _postgresql.EntityManager,
        typeof _services.HelperService === "undefined" ? Object : _services.HelperService
    ])
], CartService);

//# sourceMappingURL=cart.service.js.map