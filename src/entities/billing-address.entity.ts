import { Embedded, Entity, EntityDTO, OneToOne } from '@mikro-orm/core';
import { Base } from './base.entity';
import { Address, User } from '.';

@Entity()
export class BillingAddress extends Base {
  @Embedded()
  address!: Address;

  @OneToOne({ deleteRule: 'cascade' })
  user!: User;

  toPOJO<Entity extends this = this>(): EntityDTO<Entity> {
    {
      return {
        ...this.address,
        id: this.id,
        createdAt: this.createdAt,
        updatedAt: this.updatedAt,
      } as any;
    }
  }

  constructor(address: Address) {
    super();
    this.address = address;
  }
}
