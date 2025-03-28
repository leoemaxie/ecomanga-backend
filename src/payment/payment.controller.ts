import {
  Controller,
  Get,
  Body,
  Param,
  Delete,
  Post,
  ParseIntPipe,
  HttpStatus,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import {
  ApiDataResponse,
  ApiException,
  NoContent,
  User,
} from 'src/common/decorators';
import { User as UserEntity } from 'src/entities';
import { PaymentService } from './payment.service';
import { CreatePaymentDto, GetPaymentDto } from './dto';

@Controller('payment')
@ApiBearerAuth()
@ApiException()
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @Post()
  @ApiOperation({ summary: 'Create a payment' })
  @ApiDataResponse(GetPaymentDto, { status: HttpStatus.CREATED })
  async create(@User() user: UserEntity, @Body() dto: CreatePaymentDto) {
    return this.paymentService.create(dto, user);
  }

  @Get()
  @ApiOperation({ summary: 'Get all payments' })
  @ApiDataResponse(GetPaymentDto)
  async findAll(@User('id') userId: number) {
    return this.paymentService.findAll(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a payment' })
  @ApiDataResponse(GetPaymentDto)
  async findOne(
    @User('id') userId: number,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.paymentService.findOne(id, userId);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a payment' })
  @NoContent({ description: 'Payment deleted successfully' })
  async remove(
    @User('id') userId: number,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.paymentService.remove(id, userId);
  }
}
