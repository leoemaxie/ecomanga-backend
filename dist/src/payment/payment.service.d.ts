import { EntityManager } from '@mikro-orm/postgresql';
import { HelperService } from 'src/common/services';
import { Payment, PaymentMethod, User } from 'src/entities';
import { AddPaymentMethodDto, CreatePaymentDto, UpdatePaymentMethodDto } from './dto';
export declare class PaymentService {
    private readonly em;
    private readonly hs;
    constructor(em: EntityManager, hs: HelperService);
    create(dto: CreatePaymentDto, user: User): Promise<Payment>;
    findAll(userId: number): Promise<Payment[]>;
    findOne(id: number, userId: number): Promise<Payment>;
    remove(id: number, userId: number): Promise<void>;
    addPaymentMethod(dto: AddPaymentMethodDto, user: User): Promise<PaymentMethod>;
    getPaymentMethods(userId: number): Promise<PaymentMethod[]>;
    getPaymentMethod(id: number, userId: number): Promise<PaymentMethod>;
    removePaymentMethod(id: number, userId: number): Promise<PaymentMethod>;
    updatePaymentMethod(id: number, dto: UpdatePaymentMethodDto, userId: number): Promise<PaymentMethod>;
}
