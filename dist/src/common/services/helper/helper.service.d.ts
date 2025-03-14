import { BaseQueryDto, SearchQueryDto } from 'src/common/dto';
import { EntityClass, Loaded } from '@mikro-orm/core';
import { User } from 'src/entities';
export declare class HelperService {
    buildSearchQuery<T>(query: SearchQueryDto, fields: (keyof T)[]): any;
    buildSortQuery<T>(query: BaseQueryDto, fields: (keyof T)[]): any;
    buildFilterQuery<T>(query: any, fields: (keyof T)[]): any;
    buildGroupQuery<T>(query: BaseQueryDto, fields: (keyof T)[]): any;
    buildQuery<T>(query: BaseQueryDto, fields: (keyof T)[]): any;
    removeBaseQuery<T extends BaseQueryDto>(dto: T): any;
    removeEmptyQuery<T>(query: T): any;
    verifyOwnership<T extends object>(entity: T, userId: number, ownershipCheck: (entity: T, userId: number) => boolean): boolean;
    mapEntityToDto<K, T, U>(entity: Loaded<K>, dtoClass: new () => T, relationships?: Partial<Record<keyof T, keyof U | keyof User>>): T;
    getFieldsFromDto<T, U>(entityClass: EntityClass<T>, dtoClass: new () => U): any;
}
