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
exports.Address = void 0;
const openapi = require("@nestjs/swagger");
const core_1 = require("@mikro-orm/core");
let Address = class Address {
    street;
    city;
    state;
    zip;
    country;
    static _OPENAPI_METADATA_FACTORY() {
        return { street: { required: true, type: () => String }, city: { required: true, type: () => String }, state: { required: true, type: () => String }, zip: { required: true, type: () => String }, country: { required: true, type: () => String } };
    }
};
exports.Address = Address;
__decorate([
    (0, core_1.Property)({ length: 100 }),
    __metadata("design:type", String)
], Address.prototype, "street", void 0);
__decorate([
    (0, core_1.Property)({ length: 50 }),
    __metadata("design:type", String)
], Address.prototype, "city", void 0);
__decorate([
    (0, core_1.Property)({ length: 50 }),
    __metadata("design:type", String)
], Address.prototype, "state", void 0);
__decorate([
    (0, core_1.Property)({ length: 10 }),
    __metadata("design:type", String)
], Address.prototype, "zip", void 0);
__decorate([
    (0, core_1.Property)({ length: 50 }),
    __metadata("design:type", String)
], Address.prototype, "country", void 0);
exports.Address = Address = __decorate([
    (0, core_1.Embeddable)()
], Address);
//# sourceMappingURL=address.entity.js.map