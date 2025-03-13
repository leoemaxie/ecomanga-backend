"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MailService", {
    enumerable: true,
    get: function() {
        return MailService;
    }
});
const _common = require("@nestjs/common");
const _mailer = require("@nestjs-modules/mailer");
const _eventemitter = require("@nestjs/event-emitter");
const _events = require("../common/events");
const _constants = require("../common/constants");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
let MailService = class MailService {
    async sendUserConfirmation(payload) {
        await this.mailerService.sendMail({
            to: payload.user.email,
            subject: 'Welcome to EcoManga! Confirm your Email',
            template: './welcome-user',
            context: {
                name: `${payload.user.firstName} ${payload.user.lastName}`,
                otp: payload.token.numericOtp,
                expiresAt: payload.token.formatExpiresAt({})
            }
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
                expiresAt: payload.token.formatExpiresAt({})
            }
        });
    }
    // @OnEvent(OrderStatus.CREATED)
    async sendOrderConfirmation(payload) {
        await this.mailerService.sendMail({
            to: payload.order.user.email,
            subject: 'Order Confirmation',
            template: './order-confirmation',
            context: {
                name: `${payload.order.user.firstName} ${payload.order.user.lastName}`,
                orderId: payload.order.id,
                order: payload.order,
                orderDate: this.formatDate(payload.order.createdAt)
            }
        });
    }
    // @OnEvent(PaymentStatus.SUCCESS)
    async sendPaymentConfirmation(payload) {
        await this.mailerService.sendMail({
            to: payload.payment.user.email,
            subject: 'Payment Confirmation',
            template: './withdrawal',
            context: {
                name: `${payload.payment.user.firstName} ${payload.payment.user.lastName}`,
                amount: payload.payment.amount,
                paymentDate: this.formatDate(payload.payment.updatedAt)
            }
        });
    }
    formatDate(date) {
        return new Date(date).toLocaleString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: 'numeric',
            minute: 'numeric',
            hour12: true
        });
    }
    constructor(mailerService){
        this.mailerService = mailerService;
    }
};
_ts_decorate([
    (0, _eventemitter.OnEvent)(_constants.Account.CREATED),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _events.AccountCreatedEvent === "undefined" ? Object : _events.AccountCreatedEvent
    ]),
    _ts_metadata("design:returntype", Promise)
], MailService.prototype, "sendUserConfirmation", null);
_ts_decorate([
    (0, _eventemitter.OnEvent)(_constants.Account.PASSWORD_RESET),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _events.PasswordResetEvent === "undefined" ? Object : _events.PasswordResetEvent
    ]),
    _ts_metadata("design:returntype", Promise)
], MailService.prototype, "sendPasswordReset", null);
MailService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _mailer.MailerService === "undefined" ? Object : _mailer.MailerService
    ])
], MailService);

//# sourceMappingURL=mail.service.js.map