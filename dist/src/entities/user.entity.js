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
exports.User = void 0;
const openapi = require("@nestjs/swagger");
const core_1 = require("@mikro-orm/core");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const argon2_1 = require("argon2");
const constants_1 = require("../common/constants");
const _1 = require(".");
let User = class User {
    id;
    userId = crypto.randomUUID();
    email;
    username;
    password;
    firstName;
    lastName;
    phoneNo;
    picture;
    role = constants_1.Role.USER;
    balance = 0;
    gender;
    dob;
    isBlockedUntil;
    isVerified = false;
    emailVerifiedAt;
    phoneNoVerifiedAt;
    joinedAt = new Date();
    updatedAt = new Date();
    billingAddress;
    shippingAddresses = new core_1.Collection(this);
    badges = new core_1.Collection(this);
    communities = new core_1.Collection(this);
    followers = new core_1.Collection(this);
    following = new core_1.Collection(this);
    socialAccounts = new core_1.Collection(this);
    challenges = new core_1.Collection(this);
    async hashPassword(args) {
        const password = args.changeSet?.payload.password;
        if (password) {
            this.password = await (0, argon2_1.hash)(password);
        }
    }
    async verifyPassword(password) {
        return (0, argon2_1.verify)(this.password, password);
    }
    constructor(partial) {
        Object.assign(this, partial);
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { userId: { required: false, type: () => String, default: crypto.randomUUID() }, email: { required: true, type: () => String }, username: { required: true, type: () => String }, firstName: { required: false, type: () => String }, lastName: { required: false, type: () => String }, phoneNo: { required: false, type: () => String }, picture: { required: false, type: () => String }, role: { required: false, default: constants_1.Role.USER, enum: require("../common/constants/index").Role }, balance: { required: false, type: () => Number, default: 0 }, gender: { required: false, enum: require("../common/constants/index").Gender }, dob: { required: false, type: () => Date }, isBlockedUntil: { required: false, type: () => Date }, isVerified: { required: false, type: () => Boolean, default: false }, emailVerifiedAt: { required: false, type: () => Date }, phoneNoVerifiedAt: { required: false, type: () => Date }, joinedAt: { required: true, type: () => Object, default: new Date() }, updatedAt: { required: true, type: () => Object, default: new Date() }, billingAddress: { required: false, type: () => require("./billing-address.entity").BillingAddress }, shippingAddresses: { required: true, type: () => Object, default: new core_1.Collection(this) }, badges: { required: true, type: () => Object, default: new core_1.Collection(this) }, communities: { required: true, type: () => Object, default: new core_1.Collection(this) }, followers: { required: true, type: () => Object, default: new core_1.Collection(this) }, following: { required: true, type: () => Object, default: new core_1.Collection(this) }, socialAccounts: { required: true, type: () => Object, default: new core_1.Collection(this) }, challenges: { required: true, type: () => Object, default: new core_1.Collection(this) } };
    }
};
exports.User = User;
__decorate([
    (0, swagger_1.ApiHideProperty)(),
    (0, core_1.PrimaryKey)({ autoincrement: true, hidden: true }),
    __metadata("design:type", Number)
], User.prototype, "id", void 0);
__decorate([
    (0, core_1.Property)({ type: 'uuid', index: true }),
    __metadata("design:type", String)
], User.prototype, "userId", void 0);
__decorate([
    (0, core_1.Property)({ unique: true }),
    __metadata("design:type", String)
], User.prototype, "email", void 0);
__decorate([
    (0, core_1.Property)({ unique: true, length: 30, groups: ['public'] }),
    __metadata("design:type", String)
], User.prototype, "username", void 0);
__decorate([
    (0, class_transformer_1.Exclude)(),
    (0, swagger_1.ApiHideProperty)(),
    (0, core_1.Property)({ hidden: true }),
    __metadata("design:type", String)
], User.prototype, "password", void 0);
__decorate([
    (0, core_1.Property)({ length: 50, groups: ['public'] }),
    __metadata("design:type", String)
], User.prototype, "firstName", void 0);
__decorate([
    (0, core_1.Property)({ length: 50, groups: ['public'] }),
    __metadata("design:type", String)
], User.prototype, "lastName", void 0);
__decorate([
    (0, core_1.Property)({ length: 15, unique: true }),
    __metadata("design:type", String)
], User.prototype, "phoneNo", void 0);
__decorate([
    (0, core_1.Property)({ groups: ['public'] }),
    __metadata("design:type", String)
], User.prototype, "picture", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", String)
], User.prototype, "role", void 0);
__decorate([
    (0, core_1.Property)({ type: 'bigint', check: 'balance >= 0' }),
    __metadata("design:type", Number)
], User.prototype, "balance", void 0);
__decorate([
    (0, core_1.Enum)(),
    __metadata("design:type", String)
], User.prototype, "gender", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", Date)
], User.prototype, "dob", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", Date)
], User.prototype, "isBlockedUntil", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", Boolean)
], User.prototype, "isVerified", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", Date)
], User.prototype, "emailVerifiedAt", void 0);
__decorate([
    (0, core_1.Property)(),
    __metadata("design:type", Date)
], User.prototype, "phoneNoVerifiedAt", void 0);
__decorate([
    (0, core_1.Property)({ groups: ['public'] }),
    __metadata("design:type", Object)
], User.prototype, "joinedAt", void 0);
__decorate([
    (0, core_1.Property)({ onUpdate: () => new Date() }),
    __metadata("design:type", Object)
], User.prototype, "updatedAt", void 0);
__decorate([
    (0, core_1.OneToOne)(() => _1.BillingAddress, (ba) => ba.user, {
        lazy: true,
        orphanRemoval: true,
    }),
    __metadata("design:type", _1.BillingAddress)
], User.prototype, "billingAddress", void 0);
__decorate([
    (0, core_1.OneToMany)(() => _1.ShippingAddress, (sa) => sa.user, {
        lazy: true,
        orphanRemoval: true,
    }),
    __metadata("design:type", Object)
], User.prototype, "shippingAddresses", void 0);
__decorate([
    (0, core_1.OneToMany)(() => _1.UserBadge, (ub) => ub.user),
    __metadata("design:type", Object)
], User.prototype, "badges", void 0);
__decorate([
    (0, core_1.ManyToMany)({ lazy: true }),
    __metadata("design:type", Object)
], User.prototype, "communities", void 0);
__decorate([
    (0, core_1.OneToMany)(() => _1.Follower, (f) => f.follower, {
        lazy: true,
        orphanRemoval: true,
    }),
    __metadata("design:type", Object)
], User.prototype, "followers", void 0);
__decorate([
    (0, core_1.OneToMany)(() => _1.Follower, (f) => f.follower, {
        lazy: true,
        orphanRemoval: true,
    }),
    __metadata("design:type", Object)
], User.prototype, "following", void 0);
__decorate([
    (0, core_1.OneToMany)(() => _1.SocialAccount, (sa) => sa.user, {
        lazy: true,
        orphanRemoval: true,
    }),
    __metadata("design:type", Object)
], User.prototype, "socialAccounts", void 0);
__decorate([
    (0, core_1.OneToMany)(() => _1.UserChallenge, (uc) => uc.user, {
        lazy: true,
        orphanRemoval: true,
    }),
    __metadata("design:type", Object)
], User.prototype, "challenges", void 0);
__decorate([
    (0, core_1.BeforeCreate)(),
    (0, core_1.BeforeUpdate)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], User.prototype, "hashPassword", null);
exports.User = User = __decorate([
    (0, core_1.Entity)(),
    __metadata("design:paramtypes", [Object])
], User);
//# sourceMappingURL=user.entity.js.map