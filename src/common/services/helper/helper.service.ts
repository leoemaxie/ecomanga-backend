import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BaseQueryDto, SearchQueryDto } from 'src/common/dto';
import { EntityClass, Loaded } from '@mikro-orm/core';
import { User } from 'src/entities';

@Injectable()
export class HelperService {
  buildSearchQuery<T>(query: SearchQueryDto, fields: (keyof T)[]): any {
    const search = query.search?.trim();
    if (!search) return {};

    return {
      $or: fields.map((field) => ({
        [field]: { $ilike: `%${search}%` },
      })),
    };
  }

  buildSortQuery<T>(query: BaseQueryDto, fields: (keyof T)[]): any {
    const sort = query.sort?.trim();
    if (!sort) return {};

    const [field, order] = sort.split(':');
    if (!fields.includes(field as keyof T)) return {};

    return {
      [field]: order === 'desc' ? 'DESC' : 'ASC',
    };
  }

  buildFilterQuery<T>(query: any, fields: (keyof T)[]): any {
    return fields.reduce((acc, field) => {
      if (query[field]) {
        return {
          ...acc,
          [field]: query[field],
        };
      }

      return acc;
    }, {});
  }

  buildGroupQuery<T>(query: BaseQueryDto, fields: (keyof T)[]): any {
    const group = query.group?.trim();
    if (!group) return {};
    if (!fields.includes(group as keyof T)) return {};

    return {
      [group]: { $group: group as keyof T },
    };
  }

  buildQuery<T>(query: BaseQueryDto, fields: (keyof T)[]): any {
    return {
      ...this.buildSortQuery(query, fields),
      ...this.buildGroupQuery(query, fields),
    };
  }

  verifyOwnership<T extends object>(
    entity: T,
    userId: number,
    ownershipCheck: (entity: T, userId: number) => boolean,
  ): boolean {
    if (!entity) {
      throw new NotFoundException(`${entity.constructor.name} not found`);
    }
    if (!ownershipCheck(entity, userId)) {
      throw new ForbiddenException(
        `You do not have permission to modify/view this ${entity.constructor.name}`,
      );
    }
    return true;
  }

  mapEntityToDto<K, T, U>(
    entity: Loaded<K>,
    dtoClass: new () => T,
    relationships: Partial<Record<keyof T, keyof U | keyof User>> = {},
  ): T {
    const dto = new dtoClass();
    Object.keys(dto).forEach((key) => {
      if (entity.hasOwnProperty(key)) {
        if (relationships && relationships[key]) {
          dto[key] = entity[key][relationships[key]];
        } else {
          (dto as any)[key] = (entity as any)[key];
        }
      }
    });
    return dto;
  }

  mapDtoToFields<T, U>(
    entityClass: EntityClass<T>,
    dtoClass: new () => U,
  ): any {
    const dto = new dtoClass();
    const fields: (keyof U | string)[] = [];

    Object.keys(dto).forEach((key) => {
      if (key in entityClass.prototype) {
        fields.push(key as keyof U);
      }
    });
    return fields;
  }
}
