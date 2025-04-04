import { BaseQueryDto, SearchQueryDto } from 'src/common/dto';
import { EntityClass, Loaded } from '@mikro-orm/core';
import { User } from 'src/entities';
export declare class HelperService {
    buildSearchQuery<T>(query: SearchQueryDto, fields: (keyof T)[]): {
        $or?: undefined;
    } | {
        $or: {
            [x: string]: {
                $ilike: string;
            };
        }[];
    };
    buildSortQuery<T>(query: BaseQueryDto, fields: (keyof T)[]): {
        orderBy?: undefined;
    } | {
        orderBy: {};
    };
    buildGroupQuery<T>(query: BaseQueryDto, fields: (keyof T)[]): {
        [x: string]: {
            $group: keyof T;
        };
    };
    buildRangeQuery<T>(query: BaseQueryDto): Record<string, any>;
    buildQuery<T>(query: BaseQueryDto, fields: (keyof T)[]): {
        orderBy?: undefined;
        limit: number;
        offset: number;
    } | {
        orderBy: {};
        limit: number;
        offset: number;
    };
    stripBaseQueryFields<T extends BaseQueryDto>(dto: T): any;
    sanitizeQuery<T>(query: T): any;
    verifyOwnership<T extends object>(entity: T, userId: number, ownershipCheck: (entity: T, userId: number) => boolean): boolean;
    mapEntityToDto<K, T, U>(entity: Loaded<K>, dtoClass: new () => T, relationships?: Partial<Record<keyof T, keyof U | keyof User>>): T;
    getFieldsFromDto<T, U>(entityClass: EntityClass<T>, dtoClass: new () => U): any;
}
