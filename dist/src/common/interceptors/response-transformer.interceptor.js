"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResponseTransformer = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const operators_1 = require("rxjs/operators");
let ResponseTransformer = class ResponseTransformer {
    reflector;
    constructor(reflector) {
        this.reflector = reflector;
    }
    intercept(context, next) {
        const isPublic = this.reflector.getAllAndOverride('isPublic', [
            context.getHandler(),
            context.getClass(),
        ]);
        const request = context.switchToHttp().getRequest();
        const response = context.switchToHttp().getResponse();
        const query = request.query;
        if (isPublic)
            return next.handle();
        return next.handle().pipe((0, operators_1.map)((res) => {
            if (Array.isArray(res)) {
                const total = res.length;
                if (total < 1)
                    return { data: res };
                const pagination = this.computePagination(request, query, total);
                this.generatePaginationHeaders(response, pagination);
                return { data: res, pagination };
            }
            return { data: res };
        }));
    }
    generatePaginationHeaders(res, pagination) {
        for (const [key, value] of Object.entries(pagination)) {
            if (key === 'links')
                continue;
            const hyphenatedKey = key
                .replace(/([a-z])([A-Z])/g, '$1-$2')
                .replace(/_/g, '-')
                .toLowerCase()
                .split('-')
                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                .join('-');
            res.setHeader(`X-${hyphenatedKey}`, value);
        }
        for (const [key, value] of Object.entries(pagination.links)) {
            res.setHeader(`Link`, `<${value}>; rel="${key}"`);
        }
    }
    buildQueryString(query) {
        const { page, limit, offset, ...rest } = query;
        const queryString = Object.entries(rest)
            .map(([key, value]) => `${key}=${value}`)
            .join('&');
        return queryString ? `${queryString}&` : '';
    }
    computePagination(req, query, total) {
        const { page = 1, limit = 50 } = query;
        const url = `${req.protocol}://${req.get('host')}${req.path}`;
        const totalPages = Math.ceil(total / limit);
        const hasNextPage = page < totalPages;
        const hasPrevPage = page > 1;
        const queryString = this.buildQueryString(query);
        const links = {
            self: `${url}?${queryString}page=${page}&limit=${limit}`,
            first: `${url}?${queryString}page=1&limit=${limit}`,
            last: `${url}?${queryString}page=${totalPages}&limit=${limit}`,
            ...(hasPrevPage && {
                prev: `${url}?${queryString}page=${page - 1}&limit=${limit}`,
            }),
            ...(hasNextPage && {
                next: `${url}?${queryString}page=${page + 1}&limit=${limit}`,
            }),
        };
        return {
            page,
            limit,
            total,
            totalPages,
            hasNextPage,
            hasPrevPage,
            links,
        };
    }
};
exports.ResponseTransformer = ResponseTransformer;
exports.ResponseTransformer = ResponseTransformer = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [core_1.Reflector])
], ResponseTransformer);
//# sourceMappingURL=response-transformer.interceptor.js.map