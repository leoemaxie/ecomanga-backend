import { BaseEntity } from '@mikro-orm/core';
export declare abstract class Base extends BaseEntity {
    id?: number | bigint;
    createdAt?: Date;
    updatedAt?: Date;
}
