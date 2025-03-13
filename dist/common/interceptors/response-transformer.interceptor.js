"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ResponseTransformer", {
    enumerable: true,
    get: function() {
        return ResponseTransformer;
    }
});
const _common = require("@nestjs/common");
const _core = require("@nestjs/core");
const _operators = require("rxjs/operators");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
let ResponseTransformer = class ResponseTransformer {
    intercept(context, next) {
        const isPublic = this.reflector.getAllAndOverride('isPublic', [
            context.getHandler(),
            context.getClass()
        ]);
        const request = context.switchToHttp().getRequest();
        const response = context.switchToHttp().getResponse();
        const query = request.query;
        if (isPublic) {
            return next.handle();
        }
        return next.handle().pipe((0, _operators.map)((res)=>{
            if (Array.isArray(res)) {
                const total = res.length;
                const pagination = this.computePagination(request, query, total);
                this.generatePaginationHeaders(response, pagination);
                return {
                    data: res,
                    pagination
                };
            }
            return {
                data: res
            };
        }));
    }
    generatePaginationHeaders(res, pagination) {
        for (const [key, value] of Object.entries(pagination)){
            if (key === 'links') continue;
            const hyphenatedKey = key.replace(/([a-z])([A-Z])/g, '$1-$2').replace(/_/g, '-').toLowerCase().split('-').map((word)=>word.charAt(0).toUpperCase() + word.slice(1)).join('-');
            res.setHeader(`X-Pagination-${hyphenatedKey}`, value);
        }
        for (const [key, value] of Object.entries(pagination.links)){
            res.setHeader(`Link`, `<${value}>; rel="${key}"`);
        }
    }
    computePagination(req, query, total) {
        if (total === 0) return null;
        const { page = 1, limit = 100 } = query;
        const url = `${req.protocol}://${req.get('host')}${req.path}`;
        const totalPages = Math.ceil(total / limit);
        const hasNextPage = page < totalPages;
        const hasPrevPage = page > 1;
        const links = {
            self: `${url}?page=${page}&limit=${limit}`,
            first: `${url}?page=1&limit=${limit}`,
            last: `${url}?page=${totalPages}&limit=${limit}`,
            ...hasPrevPage && {
                prev: `${url}?page=${page - 1}&limit=${limit}`
            },
            ...hasNextPage && {
                next: `${url}?page=${page + 1}&limit=${limit}`
            }
        };
        return {
            page,
            limit,
            total,
            totalPages,
            hasNextPage,
            hasPrevPage,
            links
        };
    }
    constructor(reflector){
        this.reflector = reflector;
    }
};
ResponseTransformer = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _core.Reflector === "undefined" ? Object : _core.Reflector
    ])
], ResponseTransformer);

//# sourceMappingURL=response-transformer.interceptor.js.map