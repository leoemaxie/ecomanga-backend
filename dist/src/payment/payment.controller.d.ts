import { Payment, User as UserEntity } from 'src/entities';
import { PaymentService } from './payment.service';
import { CreatePaymentDto } from './dto';
export declare class PaymentController {
    private readonly paymentService;
    constructor(paymentService: PaymentService);
    create(user: UserEntity, dto: CreatePaymentDto): Promise<Payment>;
    findAll(userId: number): Promise<Payment[]>;
    findOne(userId: number, id: number): Promise<Payment>;
    remove(userId: number, id: number): Promise<void>;
}
