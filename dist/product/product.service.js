"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ProductService", {
    enumerable: true,
    get: function() {
        return ProductService;
    }
});
const _common = require("@nestjs/common");
const _postgresql = require("@mikro-orm/postgresql");
const _entities = require("../entities");
const _services = require("../common/services");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
let ProductService = class ProductService {
    async create(dto, user) {
        const product = new _entities.Product({
            ...dto,
            seller: user
        });
        await this.em.persistAndFlush(product);
        return product;
    }
    async findAll(req, query, userId) {
        const products = await this.em.find(_entities.Product, {
            ...query,
            seller: userId
        });
        return products;
    }
    async findOne(id, userId) {
        const product = await this.em.findOne(_entities.Product, {
            id,
            seller: userId
        });
        if (!product) {
            throw new _common.NotFoundException('Product not found');
        }
        return product;
    }
    async update(id, userId, dto) {
        const product = await this.em.findOne(_entities.Product, {
            id,
            seller: userId
        });
        if (!product) {
            throw new _common.NotFoundException('Product not found');
        }
        this.em.assign(product, dto);
        await this.em.persistAndFlush(product);
        return product;
    }
    async delete(id, userId) {
        const product = await this.em.findOne(_entities.Product, {
            id,
            seller: userId
        });
        if (!product) {
            throw new _common.NotFoundException('Product not found');
        }
        await this.em.removeAndFlush(product);
        return product;
    }
    async deleteAll(userId) {
        await this.em.nativeDelete(_entities.Product, {
            seller: userId
        });
    }
    constructor(em, hs){
        this.em = em;
        this.hs = hs;
    }
};
ProductService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _postgresql.EntityManager === "undefined" ? Object : _postgresql.EntityManager,
        typeof _services.HelperService === "undefined" ? Object : _services.HelperService
    ])
], ProductService);

//# sourceMappingURL=product.service.js.map