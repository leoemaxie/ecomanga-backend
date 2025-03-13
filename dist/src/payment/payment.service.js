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
exports.PaymentService = void 0;
const common_1 = require("@nestjs/common");
const postgresql_1 = require("@mikro-orm/postgresql");
const services_1 = require("../common/services");
const entities_1 = require("../entities");
let PaymentService = class PaymentService {
    em;
    hs;
    constructor(em, hs) {
        this.em = em;
        this.hs = hs;
    }
    async create(dto, user) {
        const paymentMethod = await this.em.findOneOrFail(entities_1.PaymentMethod, {
            id: dto.paymentMethodId,
            user: user.id,
        });
        const payment = new entities_1.Payment({ ...dto, user, paymentMethod });
        await this.em.persistAndFlush(payment);
        return payment;
    }
    async findAll(userId) {
        const payments = await this.em.find(entities_1.Payment, { user: userId });
        return payments;
    }
    async findOne(id, userId) {
        const payment = await this.em.findOneOrFail(entities_1.Payment, { id, user: userId });
        return payment;
    }
    async remove(id, userId) {
        const payment = await this.em.findOneOrFail(entities_1.Payment, { id, user: userId });
        await this.em.removeAndFlush(payment);
    }
    async addPaymentMethod(dto, user) {
        const paymentMethod = new entities_1.PaymentMethod(user, dto.cardNumber, dto.expirationDate, dto.cvv);
        await this.em.persistAndFlush(paymentMethod);
        return paymentMethod;
    }
    async getPaymentMethods(userId) {
        const paymentMethods = await this.em.find(entities_1.PaymentMethod, { user: userId });
        return paymentMethods;
    }
    async getPaymentMethod(id, userId) {
        const paymentMethod = await this.em.findOneOrFail(entities_1.PaymentMethod, {
            id,
            user: userId,
        });
        return paymentMethod;
    }
    async removePaymentMethod(id, userId) {
        const paymentMethod = await this.em.findOneOrFail(entities_1.PaymentMethod, {
            id,
            user: userId,
        });
        await this.em.removeAndFlush(paymentMethod);
        return paymentMethod;
    }
    async updatePaymentMethod(id, dto, userId) {
        const paymentMethod = await this.em.findOneOrFail(entities_1.PaymentMethod, {
            id,
            user: userId,
        });
        this.em.assign(paymentMethod, dto);
        await this.em.flush();
        return paymentMethod;
    }
};
exports.PaymentService = PaymentService;
exports.PaymentService = PaymentService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager,
        services_1.HelperService])
], PaymentService);
//# sourceMappingURL=payment.service.js.map