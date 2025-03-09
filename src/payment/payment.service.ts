import { Injectable } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { HelperService } from 'src/common/services';
import { MappedData } from 'src/common/dto';
import { Payment, PaymentMethod, User } from 'src/entities';
import {
  AddPaymentMethodDto,
  CreatePaymentDto,
  GetPaymentMethodDto,
  UpdatePaymentMethodDto,
} from './dto';

@Injectable()
export class PaymentService {
  constructor(
    private readonly em: EntityManager,
    private readonly hs: HelperService,
  ) {}
  async create(
    dto: CreatePaymentDto,
    user: User,
  ): Promise<MappedData<Payment>> {
    const paymentMethod = await this.em.findOneOrFail(PaymentMethod, {
      id: dto.paymentMethodId,
      user: user.id,
    });
    const payment = new Payment({ ...dto, user, paymentMethod });
    await this.em.persistAndFlush(payment);
    return this.hs.mapData(payment);
  }

  async findAll(userId: number): Promise<MappedData<Payment[]>> {
    const payments = await this.em.find(Payment, { user: userId });
    return this.hs.mapData(payments);
  }

  async findOne(id: number, userId: number): Promise<MappedData<Payment>> {
    const payment = await this.em.findOneOrFail(Payment, { id, user: userId });
    return this.hs.mapData(payment);
  }

  async remove(id: number, userId: number): Promise<void> {
    const payment = await this.em.findOneOrFail(Payment, { id, user: userId });
    await this.em.removeAndFlush(payment);
  }

  async addPaymentMethod(
    dto: AddPaymentMethodDto,
    user: User,
  ): Promise<MappedData<PaymentMethod>> {
    const paymentMethod = new PaymentMethod(
      user,
      dto.cardNumber,
      dto.expirationDate,
      dto.cvv,
    );
    await this.em.persistAndFlush(paymentMethod);
    return this.hs.mapData(paymentMethod);
  }

  async getPaymentMethods(
    userId: number,
  ): Promise<MappedData<PaymentMethod[]>> {
    const paymentMethods = await this.em.find(PaymentMethod, { user: userId });
    return this.hs.mapData(paymentMethods);
  }

  async getPaymentMethod(
    id: number,
    userId: number,
  ): Promise<MappedData<PaymentMethod>> {
    const paymentMethod = await this.em.findOneOrFail(PaymentMethod, {
      id,
      user: userId,
    });
    return this.hs.mapData(paymentMethod);
  }

  async removePaymentMethod(
    id: number,
    userId: number,
  ): Promise<MappedData<PaymentMethod>> {
    const paymentMethod = await this.em.findOneOrFail(PaymentMethod, {
      id,
      user: userId,
    });
    await this.em.removeAndFlush(paymentMethod);
    return this.hs.mapData(paymentMethod);
  }

  async updatePaymentMethod(
    id: number,
    dto: UpdatePaymentMethodDto,
    userId: number,
  ): Promise<MappedData<PaymentMethod>> {
    const paymentMethod = await this.em.findOneOrFail(PaymentMethod, {
      id,
      user: userId,
    });

    this.em.assign(paymentMethod, dto);
    await this.em.flush();
    return this.hs.mapData(paymentMethod);
  }
}
