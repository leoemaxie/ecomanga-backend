"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "HelperService", {
    enumerable: true,
    get: function() {
        return HelperService;
    }
});
const _common = require("@nestjs/common");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
let HelperService = class HelperService {
    buildSearchQuery(query, fields) {
        const search = query.search?.trim();
        if (!search) return {};
        return {
            $or: fields.map((field)=>({
                    [field]: {
                        $ilike: `%${search}%`
                    }
                }))
        };
    }
    buildSortQuery(query, fields) {
        const sort = query.sort?.trim();
        if (!sort) return {};
        const [field, order] = sort.split(':');
        if (!fields.includes(field)) return {};
        return {
            [field]: order === 'desc' ? 'DESC' : 'ASC'
        };
    }
    buildFilterQuery(query, fields) {
        return fields.reduce((acc, field)=>{
            if (query[field]) {
                return {
                    ...acc,
                    [field]: query[field]
                };
            }
            return acc;
        }, {});
    }
    buildGroupQuery(query, fields) {
        const group = query.group?.trim();
        if (!group) return {};
        if (!fields.includes(group)) return {};
        return {
            [group]: {
                $group: group
            }
        };
    }
    buildQuery(query, fields) {
        return {
            ...this.buildSortQuery(query, fields),
            ...this.buildGroupQuery(query, fields)
        };
    }
    verifyOwnership(entity, userId, ownershipCheck) {
        if (!ownershipCheck(entity, userId)) {
            throw new _common.ForbiddenException(`You do not have permission to modify/view this ${entity.constructor.name}`);
        }
        return true;
    }
    mapEntityToDto(entity, dtoClass, relationships = {}) {
        const dto = new dtoClass();
        Object.keys(dto).forEach((key)=>{
            if (entity.hasOwnProperty(key)) {
                if (relationships && relationships[key]) {
                    dto[key] = entity[key][relationships[key]];
                } else {
                    dto[key] = entity[key];
                }
            }
        });
        return dto;
    }
    getFieldsFromDto(entityClass, dtoClass) {
        const dto = new dtoClass();
        const fields = [];
        Object.keys(dto).forEach((key)=>{
            console.log('key', key);
            if (key in entityClass.prototype) {
                fields.push(key);
            }
        });
        return fields;
    }
};
HelperService = _ts_decorate([
    (0, _common.Injectable)()
], HelperService);

//# sourceMappingURL=helper.service.js.map