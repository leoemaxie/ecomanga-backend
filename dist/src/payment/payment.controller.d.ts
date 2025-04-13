import { User as UserEntity } from 'src/entities';
import { PaymentService } from './payment.service';
import { CreatePaymentDto } from './dto';
export declare class PaymentController {
    private readonly paymentService;
    constructor(paymentService: PaymentService);
    create(user: UserEntity, dto: CreatePaymentDto): Promise<import("src/entities").Payment>;
    findAll(userId: number): Promise<import("src/entities").Payment[]>;
    findOne(userId: number, id: number): Promise<import("src/entities").Payment>;
    remove(userId: number, id: number): Promise<void>;
}
