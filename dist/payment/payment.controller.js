"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PaymentController", {
    enumerable: true,
    get: function() {
        return PaymentController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../common/decorators");
const _entities = require("../entities");
const _paymentservice = require("./payment.service");
const _dto = require("./dto");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
function _ts_param(paramIndex, decorator) {
    return function(target, key) {
        decorator(target, key, paramIndex);
    };
}
let PaymentController = class PaymentController {
    async create(user, dto) {
        return this.paymentService.create(dto, user);
    }
    async findAll(userId) {
        return this.paymentService.findAll(userId);
    }
    async findOne(userId, id) {
        return this.paymentService.findOne(id, userId);
    }
    async remove(userId, id) {
        return this.paymentService.remove(id, userId);
    }
    constructor(paymentService){
        this.paymentService = paymentService;
    }
};
_ts_decorate([
    (0, _common.Post)(),
    (0, _swagger.ApiOperation)({
        summary: 'Create a payment'
    }),
    (0, _decorators.ApiDataResponse)(_entities.Payment),
    _ts_param(0, (0, _decorators.User)()),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _entities.User === "undefined" ? Object : _entities.User,
        typeof _dto.CreatePaymentDto === "undefined" ? Object : _dto.CreatePaymentDto
    ]),
    _ts_metadata("design:returntype", Promise)
], PaymentController.prototype, "create", null);
_ts_decorate([
    (0, _common.Get)(),
    (0, _swagger.ApiOperation)({
        summary: 'Get all payments'
    }),
    (0, _decorators.ApiDataResponse)(_entities.Payment),
    _ts_param(0, (0, _decorators.User)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number
    ]),
    _ts_metadata("design:returntype", Promise)
], PaymentController.prototype, "findAll", null);
_ts_decorate([
    (0, _common.Get)(':id'),
    (0, _swagger.ApiOperation)({
        summary: 'Get a payment'
    }),
    (0, _decorators.ApiDataResponse)(_entities.Payment),
    _ts_param(0, (0, _decorators.User)('id')),
    _ts_param(1, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        Number
    ]),
    _ts_metadata("design:returntype", Promise)
], PaymentController.prototype, "findOne", null);
_ts_decorate([
    (0, _common.Delete)(':id'),
    (0, _swagger.ApiOperation)({
        summary: 'Delete a payment'
    }),
    (0, _decorators.NoContent)({
        description: 'Payment deleted successfully'
    }),
    _ts_param(0, (0, _decorators.User)('id')),
    _ts_param(1, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        Number
    ]),
    _ts_metadata("design:returntype", Promise)
], PaymentController.prototype, "remove", null);
PaymentController = _ts_decorate([
    (0, _common.Controller)('payment'),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.ApiException)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _paymentservice.PaymentService === "undefined" ? Object : _paymentservice.PaymentService
    ])
], PaymentController);

//# sourceMappingURL=payment.controller.js.map