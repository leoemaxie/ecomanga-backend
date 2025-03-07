import { Order } from 'src/entities';

export class OrderCreatedEvent {
  constructor(
    public readonly order: Order,
  ) {}
}

export class OrderDeletedEvent {
  constructor(
    public readonly order: Order,
  ) {}
}

export class OrderCompletedEvent {
  constructor(
    public readonly order: Order,
  ) {}
}