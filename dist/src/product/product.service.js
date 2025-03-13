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
exports.ProductService = void 0;
const common_1 = require("@nestjs/common");
const postgresql_1 = require("@mikro-orm/postgresql");
const entities_1 = require("../entities");
const services_1 = require("../common/services");
let ProductService = class ProductService {
    em;
    hs;
    constructor(em, hs) {
        this.em = em;
        this.hs = hs;
    }
    async create(dto, user) {
        const product = new entities_1.Product({ ...dto, seller: user });
        await this.em.persistAndFlush(product);
        return product;
    }
    async findAll(req, query, userId) {
        const products = await this.em.find(entities_1.Product, {
            ...query,
            seller: userId,
        });
        return products;
    }
    async findOne(id, userId) {
        const product = await this.em.findOne(entities_1.Product, {
            id,
            seller: userId,
        });
        if (!product) {
            throw new common_1.NotFoundException('Product not found');
        }
        return product;
    }
    async update(id, userId, dto) {
        const product = await this.em.findOne(entities_1.Product, {
            id,
            seller: userId,
        });
        if (!product) {
            throw new common_1.NotFoundException('Product not found');
        }
        this.em.assign(product, dto);
        await this.em.persistAndFlush(product);
        return product;
    }
    async delete(id, userId) {
        const product = await this.em.findOne(entities_1.Product, {
            id,
            seller: userId,
        });
        if (!product) {
            throw new common_1.NotFoundException('Product not found');
        }
        await this.em.removeAndFlush(product);
        return product;
    }
    async deleteAll(userId) {
        await this.em.nativeDelete(entities_1.Product, { seller: userId });
    }
};
exports.ProductService = ProductService;
exports.ProductService = ProductService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager,
        services_1.HelperService])
], ProductService);
//# sourceMappingURL=product.service.js.map