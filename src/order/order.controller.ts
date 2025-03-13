import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpStatus,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { ApiDataResponse, ApiException, User } from 'src/common/decorators';
import { OrderService } from './order.service';
import { CreateOrderDto, GetOrderDto } from './dto';
import { User as UserEntity } from 'src/entities';

@Controller('order')
@ApiBearerAuth()
@ApiException()
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Post()
  @ApiOperation({ summary: 'Create an order' })
  @ApiDataResponse(GetOrderDto, { status: HttpStatus.CREATED })
  create(@User() user: UserEntity, @Body() dto: CreateOrderDto) {
    return this.orderService.create(dto, user);
  }
}
