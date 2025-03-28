import {
  BadRequestException,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { BaseQueryDto, SearchQueryDto } from 'src/common/dto';
import { EntityClass, Loaded } from '@mikro-orm/core';
import { User } from 'src/entities';

@Injectable()
export class HelperService {
  buildSearchQuery<T>(query: SearchQueryDto, fields: (keyof T)[]) {
    const search = query.search?.trim();

    if (!search) return {};

    return {
      $or: fields.map((field) => ({
        [field]: { $ilike: `%${search}%` },
      })),
    };
  }

  buildSortQuery<T>(query: BaseQueryDto, fields: (keyof T)[]) {
    const sort = query.sort?.trim();

    if (!sort) return {};

    const sortGroup = sort.split(',').reduce((acc, sortField) => {
      const direction = sortField.startsWith('-') ? 'DESC' : 'ASC';
      const field = sortField.replace(/^-/, '');
      if (!fields.includes(field as keyof T)) return acc;
      acc[field] = direction;
      return acc;
    }, {});

    return {
      orderBy: sortGroup,
    };
  }

  buildGroupQuery<T>(query: BaseQueryDto, fields: (keyof T)[]) {
    const group = query.group?.trim();

    if (!group) return {};
    if (!fields.includes(group as keyof T)) return {};

    return {
      [group]: { $group: group as keyof T },
    };
  }

  buildRangeQuery<T>(query: BaseQueryDto) {
    const { from, fromTime, to, toTime, dateField, lastDays } = query;
    const filters: Record<string, any> = {};

    if (lastDays) {
      const date = new Date();
      date.setDate(date.getDate() - lastDays);
      filters[dateField] = { $gte: date };
      return filters;
    }

    const parseDateTime = (date: string, time?: string): Date => {
      const parsedDate = new Date(date);
      if (time) {
        const [hours, minutes, seconds = 0] = time.split(':').map(Number);
        parsedDate.setUTCHours(hours, minutes, seconds);
      }
      return parsedDate;
    };

    if (from) {
      filters[dateField] = { $gte: parseDateTime(from, fromTime) };
    }

    if (to) {
      const toDate = parseDateTime(to, toTime);
      if (from && toDate < parseDateTime(from)) {
        throw new BadRequestException(
          `End date (${to}) must be greater than or equal to start date (${from})`,
        );
      }
      filters[dateField] = { ...filters[dateField], $lte: toDate };
    }

    return filters;
  }

  buildQuery<T>(query: BaseQueryDto, fields: (keyof T)[]) {
    return {
      limit: query.limit,
      offset: query.offset,
      ...this.buildSortQuery(query, fields),
      ...this.buildGroupQuery(query, fields),
    };
  }

  stripBaseQueryFields<T extends BaseQueryDto>(dto: T): any {
    const {
      limit,
      offset,
      sort,
      group,
      from,
      fromTime,
      toTime,
      to,
      lastDays,
      dateField,
      ...rest
    } = dto;
    return rest;
  }

  sanitizeQuery<T>(query: T): any {
    const filteredQuery = this.stripBaseQueryFields(query);
    for (const key in filteredQuery) {
      if (!filteredQuery[key]) {
        delete filteredQuery[key];
      }
    }
    return filteredQuery;
  }

  verifyOwnership<T extends object>(
    entity: T,
    userId: number,
    ownershipCheck: (entity: T, userId: number) => boolean,
  ): boolean {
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

  getFieldsFromDto<T, U>(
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
