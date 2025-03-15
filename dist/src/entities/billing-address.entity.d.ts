import { EntityDTO } from '@mikro-orm/core';
import { Base } from './base.entity';
import { Address, User } from '.';
export declare class BillingAddress extends Base {
    address: Address;
    user: User;
    toPOJO<Entity extends this = this>(): EntityDTO<Entity>;
    constructor(address: Address);
}
