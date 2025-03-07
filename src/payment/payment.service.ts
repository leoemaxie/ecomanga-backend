import { Injectable } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { HelperService } from 'src/common/services';
import { MappedData } from 'src/common/dto';
import { PaymentMethod, User } from 'src/entities';
import { AddPaymentMethodDto, GetPaymentMethodDto } from './dto';
import Stripe from 'stripe';

@Injectable()
export class PaymentService {
  private readonly stripe: Stripe;

  constructor(
    private readonly em: EntityManager,
    private readonly hs: HelperService,
  ) {
    this.stripe = new Stripe(process.env.STRIPE_API_KEY);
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

  async getPaymentMethods(user: User): Promise<MappedData<PaymentMethod[]>> {
    const paymentMethods = await this.em.find(PaymentMethod, { user: user.id });
    return this.hs.mapData(paymentMethods);
  }

  async getPaymentMethod(
    id: number,
    user: User,
  ): Promise<MappedData<PaymentMethod>> {
    const paymentMethod = await this.em.findOneOrFail(PaymentMethod, {
      id,
      user: user.id,
    });
    return this.hs.mapData(paymentMethod);
  }

  async getProducts(): Promise<Stripe.Product[]> {
    const products = await this.stripe.products.list();
    return products.data;
  }

  async getCustomers(): Promise<Stripe.Customer[]> {
    const customers = await this.stripe.customers.list();
    return customers.data;
  }
}
