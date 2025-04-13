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
exports.MailService = void 0;
const common_1 = require("@nestjs/common");
const mailer_1 = require("@nestjs-modules/mailer");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../common/events");
const constants_1 = require("../common/constants");
let MailService = class MailService {
    mailerService;
    constructor(mailerService) {
        this.mailerService = mailerService;
    }
    async sendUserConfirmation(payload) {
        await this.mailerService.sendMail({
            to: payload.user.email,
            subject: 'Welcome to EcoManga! Confirm your Email',
            template: './welcome-user',
            context: {
                name: `${payload.user.firstName} ${payload.user.lastName}`,
                otp: payload.token.numericOtp,
                expiresAt: payload.token.formatExpiresAt({}),
            },
        });
    }
    async sendPasswordReset(payload) {
        await this.mailerService.sendMail({
            to: payload.user.email,
            subject: 'Password Reset Request',
            template: './password-reset',
            context: {
                name: `${payload.user.firstName} ${payload.user.lastName}`,
                otp: payload.token.numericOtp,
                expiresAt: payload.token.formatExpiresAt({}),
            },
        });
    }
    async sendOrderConfirmation(payload) {
        await this.mailerService.sendMail({
            to: payload.order.user.email,
            subject: 'Order Confirmation',
            template: './order-confirmation',
            context: {
                name: `${payload.order.user.firstName} ${payload.order.user.lastName}`,
                orderId: payload.order.id,
                order: payload.order,
                orderDate: this.formatDate(payload.order.createdAt),
            },
        });
    }
    async sendPaymentConfirmation(payload) {
        await this.mailerService.sendMail({
            to: payload.payment.user.email,
            subject: 'Payment Confirmation',
            template: './withdrawal',
            context: {
                name: `${payload.payment.user.firstName} ${payload.payment.user.lastName}`,
                amount: payload.payment.amount,
                paymentDate: this.formatDate(payload.payment.updatedAt),
            },
        });
    }
    formatDate(date) {
        return new Date(date).toLocaleString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: 'numeric',
            minute: 'numeric',
            hour12: true,
        });
    }
};
exports.MailService = MailService;
__decorate([
    (0, event_emitter_1.OnEvent)(constants_1.Account.CREATED),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [events_1.AccountCreatedEvent]),
    __metadata("design:returntype", Promise)
], MailService.prototype, "sendUserConfirmation", null);
__decorate([
    (0, event_emitter_1.OnEvent)(constants_1.Account.PASSWORD_RESET),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [events_1.PasswordResetEvent]),
    __metadata("design:returntype", Promise)
], MailService.prototype, "sendPasswordReset", null);
exports.MailService = MailService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [mailer_1.MailerService])
], MailService);
//# sourceMappingURL=mail.service.js.map