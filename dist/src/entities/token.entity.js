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
exports.Token = void 0;
const openapi = require("@nestjs/swagger");
const core_1 = require("@mikro-orm/core");
const crypto = __importStar(require("crypto"));
const argon2 = __importStar(require("argon2"));
const base_entity_1 = require("./base.entity");
const user_entity_1 = require("./user.entity");
const constants_1 = require("../common/constants");
let Token = class Token extends base_entity_1.Base {
    otp = this.generateOtp();
    type;
    count = 1;
    numericOtp = this.otp;
    expiresAt;
    user;
    generateOtp() {
        const digest = crypto.randomBytes(4).toString('hex');
        return (parseInt(digest, 16) % 1000000).toString().padStart(6, '0');
    }
    async hashOtp() {
        if (this.otp) {
            this.otp = await argon2.hash(this.numericOtp);
        }
    }
    async verifyOtp(otp) {
        return argon2.verify(this.otp, otp);
    }
    formatExpiresAt({ year = 'numeric', month = 'long', day = 'numeric', hour = 'numeric', minute = 'numeric', hour12 = true, }) {
        return new Date(this.expiresAt).toLocaleString('en-US', {
            year,
            month,
            day,
            hour,
            minute,
            hour12,
        });
    }
    constructor(partial) {
        super();
        this.expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 3);
        Object.assign(this, partial);
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { otp: { required: false, type: () => String, default: this.generateOtp() }, type: { required: true, enum: require("../common/constants/index").TokenType }, count: { required: false, type: () => Number, default: 1 }, numericOtp: { required: false, type: () => String, default: this.otp }, expiresAt: { required: false, type: () => Date }, user: { required: true, type: () => require("./user.entity").User } };
    }
};
exports.Token = Token;
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", String)
], Token.prototype, "otp", void 0);
__decorate([
    (0, core_1.Enum)(),
    __metadata("design:type", Number)
], Token.prototype, "type", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", Number)
], Token.prototype, "count", void 0);
__decorate([
    (0, core_1.Property)({ persist: false }),
    __metadata("design:type", String)
], Token.prototype, "numericOtp", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", Date)
], Token.prototype, "expiresAt", void 0);
__decorate([
    (0, core_1.ManyToOne)({ deleteRule: 'cascade' }),
    __metadata("design:type", user_entity_1.User)
], Token.prototype, "user", void 0);
__decorate([
    (0, core_1.BeforeCreate)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], Token.prototype, "hashOtp", null);
exports.Token = Token = __decorate([
    (0, core_1.Entity)(),
    __metadata("design:paramtypes", [Object])
], Token);
//# sourceMappingURL=token.entity.js.map