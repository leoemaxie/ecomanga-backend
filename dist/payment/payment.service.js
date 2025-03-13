"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PaymentService", {
    enumerable: true,
    get: function() {
        return PaymentService;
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
let PaymentService = class PaymentService {
    async create(dto, user) {
        const paymentMethod = await this.em.findOneOrFail(_entities.PaymentMethod, {
            id: dto.paymentMethodId,
            user: user.id
        });
        const payment = new _entities.Payment({
            ...dto,
            user,
            paymentMethod
        });
        await this.em.persistAndFlush(payment);
        return payment;
    }
    async findAll(userId) {
        const payments = await this.em.find(_entities.Payment, {
            user: userId
        });
        return payments;
    }
    async findOne(id, userId) {
        const payment = await this.em.findOneOrFail(_entities.Payment, {
            id,
            user: userId
        });
        return payment;
    }
    async remove(id, userId) {
        const payment = await this.em.findOneOrFail(_entities.Payment, {
            id,
            user: userId
        });
        await this.em.removeAndFlush(payment);
    }
    async addPaymentMethod(dto, user) {
        const paymentMethod = new _entities.PaymentMethod(user, dto.cardNumber, dto.expirationDate, dto.cvv);
        await this.em.persistAndFlush(paymentMethod);
        return paymentMethod;
    }
    async getPaymentMethods(userId) {
        const paymentMethods = await this.em.find(_entities.PaymentMethod, {
            user: userId
        });
        return paymentMethods;
    }
    async getPaymentMethod(id, userId) {
        const paymentMethod = await this.em.findOneOrFail(_entities.PaymentMethod, {
            id,
            user: userId
        });
        return paymentMethod;
    }
    async removePaymentMethod(id, userId) {
        const paymentMethod = await this.em.findOneOrFail(_entities.PaymentMethod, {
            id,
            user: userId
        });
        await this.em.removeAndFlush(paymentMethod);
        return paymentMethod;
    }
    async updatePaymentMethod(id, dto, userId) {
        const paymentMethod = await this.em.findOneOrFail(_entities.PaymentMethod, {
            id,
            user: userId
        });
        this.em.assign(paymentMethod, dto);
        await this.em.flush();
        return paymentMethod;
    }
    constructor(em, hs){
        this.em = em;
        this.hs = hs;
    }
};
PaymentService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _postgresql.EntityManager === "undefined" ? Object : _postgresql.EntityManager,
        typeof _services.HelperService === "undefined" ? Object : _services.HelperService
    ])
], PaymentService);

//# sourceMappingURL=payment.service.js.map