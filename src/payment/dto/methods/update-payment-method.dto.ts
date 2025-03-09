import { PartialType } from '@nestjs/swagger';
import { AddPaymentMethodDto } from './add-payment-method.dto';

export class UpdatePaymentMethodDto extends PartialType(AddPaymentMethodDto) {}
