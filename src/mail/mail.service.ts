import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import { OnEvent } from '@nestjs/event-emitter';
import { AccountCreatedEvent } from 'src/common/events';
import { Account } from 'src/common/constants';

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
        otp: payload.token.token,
        expiresIn: payload.token.expiresAt.getHours(),
      },
    });
  }
}
