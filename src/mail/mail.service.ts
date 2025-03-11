import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import { OnEvent } from '@nestjs/event-emitter';
import {
  AccountCreatedEvent,
  OrderCreatedEvent,
  PasswordResetEvent,
  PaymentCompletedEvent,
} from 'src/common/events';
import { Account, OrderStatus, PaymentStatus } from 'src/common/constants';

@Injectable()
export class MailService {
  constructor(private readonly mailerService: MailerService) {}
  @OnEvent(Account.CREATED)
  async sendUserConfirmation(payload: AccountCreatedEvent) {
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

  @OnEvent(Account.PASSWORD_RESET)
  async sendPasswordReset(payload: PasswordResetEvent) {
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

  // @OnEvent(OrderStatus.CREATED)
  async sendOrderConfirmation(payload: OrderCreatedEvent) {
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

  // @OnEvent(PaymentStatus.SUCCESS)
  async sendPaymentConfirmation(payload: PaymentCompletedEvent) {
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

  private formatDate(date: Date) {
    return new Date(date).toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      hour12: true,
    });
  }
}
