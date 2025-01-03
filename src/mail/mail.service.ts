import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import { User } from 'src/entities/user.entity';

@Injectable()
export class MailService {
  constructor(private readonly mailerService: MailerService) {}

  async sendUserConfirmation(user: User, otp: string) {
    await this.mailerService.sendMail({
      to: user.email,
      subject: 'Welcome to EcoManga! Confirm your Email',
      template: './welcome-user',
      context: {
        name: `${user.firstName} ${user.lastName}`,
        otp,
      },
    });
  }
}
