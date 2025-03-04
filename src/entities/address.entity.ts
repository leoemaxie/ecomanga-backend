import { Embeddable, Property } from '@mikro-orm/core';

@Embeddable()
export class Address {
  @Property({ length: 100 })
  street!: string;

  @Property({ length: 50 })
  city!: string;

  @Property({ length: 50 })
  state!: string;

  @Property({ length: 10 })
  zip!: string;

  @Property({ length: 50 })
  country!: string;
}
