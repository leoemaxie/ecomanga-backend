"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CartQueryDto", {
    enumerable: true,
    get: function() {
        return CartQueryDto;
    }
});
const _classvalidator = require("class-validator");
const _dto = require("../../common/dto");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
let CartQueryDto = class CartQueryDto extends _dto.BaseQueryDto {
};
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsPositive)(),
    _ts_metadata("design:type", Number)
], CartQueryDto.prototype, "productId", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsPositive)(),
    _ts_metadata("design:type", Number)
], CartQueryDto.prototype, "userId", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsPositive)(),
    _ts_metadata("design:type", Number)
], CartQueryDto.prototype, "quantity", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsPositive)(),
    _ts_metadata("design:type", Number)
], CartQueryDto.prototype, "price", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsPositive)(),
    _ts_metadata("design:type", Number)
], CartQueryDto.prototype, "total", void 0);

//# sourceMappingURL=cart-query.dto.js.map