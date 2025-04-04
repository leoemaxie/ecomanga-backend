"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HelperService = void 0;
const common_1 = require("@nestjs/common");
let HelperService = class HelperService {
    buildSearchQuery(query, fields) {
        const search = query.search?.trim();
        if (!search)
            return {};
        return {
            $or: fields.map((field) => ({
                [field]: { $ilike: `%${search}%` },
            })),
        };
    }
    buildSortQuery(query, fields) {
        const sort = query.sort?.trim();
        if (!sort)
            return {};
        const sortGroup = sort.split(',').reduce((acc, sortField) => {
            const direction = sortField.startsWith('-') ? 'DESC' : 'ASC';
            const field = sortField.replace(/^-/, '');
            if (!fields.includes(field))
                return acc;
            acc[field] = direction;
            return acc;
        }, {});
        return {
            orderBy: sortGroup,
        };
    }
    buildGroupQuery(query, fields) {
        const group = query.group?.trim();
        if (!group)
            return {};
        if (!fields.includes(group))
            return {};
        return {
            [group]: { $group: group },
        };
    }
    buildRangeQuery(query) {
        const { from, fromTime, to, toTime, dateField, lastDays } = query;
        const filters = {};
        if (lastDays) {
            const date = new Date();
            date.setDate(date.getDate() - lastDays);
            filters[dateField] = { $gte: date };
            return filters;
        }
        const parseDateTime = (date, time) => {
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
                throw new common_1.BadRequestException(`End date (${to}) must be greater than or equal to start date (${from})`);
            }
            filters[dateField] = { ...filters[dateField], $lte: toDate };
        }
        return filters;
    }
    buildQuery(query, fields) {
        return {
            limit: query.limit,
            offset: query.offset,
            ...this.buildSortQuery(query, fields),
            ...this.buildGroupQuery(query, fields),
        };
    }
    stripBaseQueryFields(dto) {
        const { limit, offset, sort, group, from, fromTime, toTime, to, lastDays, dateField, ...rest } = dto;
        return rest;
    }
    sanitizeQuery(query) {
        const filteredQuery = this.stripBaseQueryFields(query);
        for (const key in filteredQuery) {
            if (!filteredQuery[key]) {
                delete filteredQuery[key];
            }
        }
        return filteredQuery;
    }
    verifyOwnership(entity, userId, ownershipCheck) {
        if (!ownershipCheck(entity, userId)) {
            throw new common_1.ForbiddenException(`You do not have permission to modify/view this ${entity.constructor.name}`);
        }
        return true;
    }
    mapEntityToDto(entity, dtoClass, relationships = {}) {
        const dto = new dtoClass();
        Object.keys(dto).forEach((key) => {
            if (entity.hasOwnProperty(key)) {
                if (relationships && relationships[key]) {
                    dto[key] = entity[key][relationships[key]];
                }
                else {
                    dto[key] = entity[key];
                }
            }
        });
        return dto;
    }
    getFieldsFromDto(entityClass, dtoClass) {
        const dto = new dtoClass();
        const fields = [];
        Object.keys(dto).forEach((key) => {
            if (key in entityClass.prototype) {
                fields.push(key);
            }
        });
        return fields;
    }
};
exports.HelperService = HelperService;
exports.HelperService = HelperService = __decorate([
    (0, common_1.Injectable)()
], HelperService);
//# sourceMappingURL=helper.service.js.map