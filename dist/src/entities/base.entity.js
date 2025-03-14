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
exports.Base = void 0;
const openapi = require("@nestjs/swagger");
const core_1 = require("@mikro-orm/core");
const constants_1 = require("../common/constants");
function ToDate(timePeriod) {
    const date = new Date();
    let start, end;
    switch (timePeriod) {
        case constants_1.TimePeriod.TODAY:
            start = new Date(date.setHours(0, 0, 0, 0));
            end = new Date(date.setHours(23, 59, 59, 999));
            break;
        case constants_1.TimePeriod.THIS_WEEK:
            start = new Date(date.setDate(date.getDate() - date.getDay()));
            start.setHours(0, 0, 0, 0);
            end = new Date(start);
            end.setDate(end.getDate() + 6);
            end.setHours(23, 59, 59, 999);
            break;
        case constants_1.TimePeriod.THIS_MONTH:
            start = new Date(date.getFullYear(), date.getMonth(), 1);
            end = new Date(date.getFullYear(), date.getMonth() + 1, 0);
            end.setHours(23, 59, 59, 999);
            break;
        case constants_1.TimePeriod.THIS_YEAR:
            start = new Date(date.getFullYear(), 0, 1);
            end = new Date(date.getFullYear(), 11, 31);
            end.setHours(23, 59, 59, 999);
            break;
        case constants_1.TimePeriod.LAST_30_DAYS:
            start = new Date(date.setDate(date.getDate() - 30));
            start = new Date(date.setDate(date.getDate() - 90));
            start.setHours(0, 0, 0, 0);
            end = new Date();
            break;
        case constants_1.TimePeriod.LAST_180_DAYS:
            start = new Date(date.setDate(date.getDate() - 180));
            start.setHours(0, 0, 0, 0);
            end = new Date();
            break;
        default:
            start = new Date(0);
            end = new Date();
    }
    return { start, end };
}
let Base = class Base extends core_1.BaseEntity {
    id;
    createdAt = new Date();
    updatedAt = new Date();
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: false, type: () => Object }, createdAt: { required: false, type: () => Date, default: new Date() }, updatedAt: { required: false, type: () => Date, default: new Date() } };
    }
};
exports.Base = Base;
__decorate([
    (0, core_1.Property)({ primary: true, autoincrement: true }),
    __metadata("design:type", Object)
], Base.prototype, "id", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", Date)
], Base.prototype, "createdAt", void 0);
__decorate([
    (0, core_1.Property)({ onUpdate: () => new Date() }),
    __metadata("design:type", Date)
], Base.prototype, "updatedAt", void 0);
exports.Base = Base = __decorate([
    (0, core_1.Filter)({ name: 'soft-delete', cond: { deletedAt: null } }),
    (0, core_1.Filter)({
        name: constants_1.TimePeriod.TODAY,
        cond: { createdAt: { $eq: ToDate(constants_1.TimePeriod.TODAY).start } },
    }),
    (0, core_1.Filter)({
        name: constants_1.TimePeriod.THIS_WEEK,
        cond: {
            createdAt: {
                $gte: ToDate(constants_1.TimePeriod.THIS_WEEK).start,
                $lte: ToDate(constants_1.TimePeriod.THIS_WEEK).end,
            },
        },
    })
], Base);
//# sourceMappingURL=base.entity.js.map