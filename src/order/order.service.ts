import { Injectable } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { Request } from 'express';
import { HelperService } from 'src/common/services';
import { MappedData } from 'src/common/dto';
import { Cart, Order, OrderItem, User } from 'src/entities';
import { OrderStatus } from 'src/common/constants';
import { OrderCreatedEvent } from 'src/common/events';
import {
  CreateOrderDto,
  GetOrderDto,
  ListOrderDto,
  OrderQueryDto,
  UpdateOrderDto,
} from './dto';

@Injectable()
export class OrderService {
  constructor(
    private readonly em: EntityManager,
    private readonly hs: HelperService,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  // async create(dto: CreateOrderDto, user: User): Promise<MappedData<Order>> {
  //   const cart = await this.em.findOneOrFail(Cart
  //     , { id: dto.cartId, user: user.id }
  //   );
  //   const orderItem = new OrderItem({ product: cart.products.getItems()[0], quantity: 1 });
  //   const order = new Order({ ...dto, user, items: [orderItem] });
  //   await this.em.persistAndFlush(order);

  //   cart.products.removeAll();
  //   await this.em.flush();

  //   this.eventEmitter.emitAsync(OrderCreatedEvent.name, new OrderCreatedEvent(order));
  //   return this.hs.mapData(order);
  // }
}
