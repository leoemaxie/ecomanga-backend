"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentMethod = void 0;
const openapi = require("@nestjs/swagger");
const core_1 = require("@mikro-orm/core");
const argon2 = __importStar(require("argon2"));
const base_entity_1 = require("./base.entity");
const user_entity_1 = require("./user.entity");
let PaymentMethod = class PaymentMethod extends base_entity_1.Base {
    cardHolder;
    cardNumber;
    cvv;
    serializedCardNumber;
    expirationDate;
    user;
    constructor(partial) {
        super();
        Object.assign(this, partial);
    }
    async hashCardNumber(args) {
        const cardNumber = args.changeSet?.payload.cardNumber;
        if (cardNumber) {
            this.serializedCardNumber = this.serializeCardNumber(cardNumber);
            this.cardNumber = await argon2.hash(cardNumber);
        }
    }
    async verifyCardNumber(cardNumber) {
        return argon2.verify(this.cardNumber, cardNumber);
    }
    serializeCardNumber(cardNumber) {
        return cardNumber.replace(/\d(?=\d{4})/g, '*');
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { cardHolder: { required: true, type: () => String }, cardNumber: { required: true, type: () => String }, cvv: { required: true, type: () => String }, serializedCardNumber: { required: true, type: () => String }, expirationDate: { required: true, type: () => String }, user: { required: true, type: () => require("./user.entity").User } };
    }
};
exports.PaymentMethod = PaymentMethod;
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", String)
], PaymentMethod.prototype, "cardHolder", void 0);
__decorate([
    (0, core_1.Property)({ hidden: true }),
    __metadata("design:type", String)
], PaymentMethod.prototype, "cardNumber", void 0);
__decorate([
    (0, core_1.Property)({ hidden: true }),
    __metadata("design:type", String)
], PaymentMethod.prototype, "cvv", void 0);
__decorate([
    (0, core_1.Property)({ serializedName: 'cardNumber' }),
    __metadata("design:type", String)
], PaymentMethod.prototype, "serializedCardNumber", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", String)
], PaymentMethod.prototype, "expirationDate", void 0);
__decorate([
    (0, core_1.ManyToOne)({ hidden: true }),
    __metadata("design:type", user_entity_1.User)
], PaymentMethod.prototype, "user", void 0);
__decorate([
    (0, core_1.BeforeCreate)(),
    (0, core_1.BeforeUpdate)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PaymentMethod.prototype, "hashCardNumber", null);
exports.PaymentMethod = PaymentMethod = __decorate([
    (0, core_1.Entity)(),
    __metadata("design:paramtypes", [Object])
], PaymentMethod);
//# sourceMappingURL=payment-method.entity.js.map