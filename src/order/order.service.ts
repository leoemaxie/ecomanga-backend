import { EntityManager } from '@mikro-orm/core';
import { Injectable } from '@nestjs/common';
import { HelperService } from 'src/common/services';
import { Order } from 'src/entities/order.entity';

@Injectable()
export class OrderService {
  constructor(
    private readonly em: EntityManager,
    private readonly hs: HelperService,
  ) {}
}
