import { MailerService } from '@nestjs-modules/mailer';
import { AccountCreatedEvent, OrderCreatedEvent, PasswordResetEvent, PaymentCompletedEvent } from 'src/common/events';
export declare class MailService {
    private readonly mailerService;
    constructor(mailerService: MailerService);
    sendUserConfirmation(payload: AccountCreatedEvent): Promise<void>;
    sendPasswordReset(payload: PasswordResetEvent): Promise<void>;
    sendOrderConfirmation(payload: OrderCreatedEvent): Promise<void>;
    sendPaymentConfirmation(payload: PaymentCompletedEvent): Promise<void>;
    private formatDate;
}
