"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "User", {
    enumerable: true,
    get: function() {
        return User;
    }
});
const _core = require("@mikro-orm/core");
const _swagger = require("@nestjs/swagger");
const _classtransformer = require("class-transformer");
const _argon2 = require("argon2");
const _constants = require("../common/constants");
const _ = require(".");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
let User = class User {
    async hashPassword(args) {
        const password = args.changeSet?.payload.password;
        if (password) {
            this.password = await (0, _argon2.hash)(password);
        }
    }
    async verifyPassword(password) {
        return (0, _argon2.verify)(this.password, password);
    }
    constructor(partial){
        this.userId = crypto.randomUUID();
        this.role = _constants.Role.USER;
        this.balance = 0;
        this.isVerified = false;
        this.joinedAt = new Date();
        this.updatedAt = new Date();
        this.shippingAddresses = new _core.Collection(this);
        this.badges = new _core.Collection(this);
        this.communities = new _core.Collection(this);
        this.followers = new _core.Collection(this);
        this.following = new _core.Collection(this);
        this.socialAccounts = new _core.Collection(this);
        this.challenges = new _core.Collection(this);
        Object.assign(this, partial);
    }
};
_ts_decorate([
    (0, _swagger.ApiHideProperty)(),
    (0, _core.PrimaryKey)({
        autoincrement: true,
        hidden: true
    }),
    _ts_metadata("design:type", Number)
], User.prototype, "id", void 0);
_ts_decorate([
    (0, _core.Property)({
        type: 'uuid',
        index: true
    }),
    _ts_metadata("design:type", String)
], User.prototype, "userId", void 0);
_ts_decorate([
    (0, _core.Property)({
        unique: true
    }),
    _ts_metadata("design:type", String)
], User.prototype, "email", void 0);
_ts_decorate([
    (0, _core.Property)({
        unique: true,
        length: 30,
        groups: [
            'public'
        ]
    }),
    _ts_metadata("design:type", String)
], User.prototype, "username", void 0);
_ts_decorate([
    (0, _classtransformer.Exclude)(),
    (0, _swagger.ApiHideProperty)(),
    (0, _core.Property)({
        hidden: true
    }),
    _ts_metadata("design:type", String)
], User.prototype, "password", void 0);
_ts_decorate([
    (0, _core.Property)({
        length: 50,
        groups: [
            'public'
        ]
    }),
    _ts_metadata("design:type", String)
], User.prototype, "firstName", void 0);
_ts_decorate([
    (0, _core.Property)({
        length: 50,
        groups: [
            'public'
        ]
    }),
    _ts_metadata("design:type", String)
], User.prototype, "lastName", void 0);
_ts_decorate([
    (0, _core.Property)({
        length: 15,
        unique: true
    }),
    _ts_metadata("design:type", String)
], User.prototype, "phoneNo", void 0);
_ts_decorate([
    (0, _core.Property)({
        groups: [
            'public'
        ]
    }),
    _ts_metadata("design:type", String)
], User.prototype, "picture", void 0);
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", typeof _constants.Role === "undefined" ? Object : _constants.Role)
], User.prototype, "role", void 0);
_ts_decorate([
    (0, _core.Property)({
        type: 'bigint',
        check: 'balance >= 0'
    }),
    _ts_metadata("design:type", Number)
], User.prototype, "balance", void 0);
_ts_decorate([
    (0, _core.Enum)(),
    _ts_metadata("design:type", typeof _constants.Gender === "undefined" ? Object : _constants.Gender)
], User.prototype, "gender", void 0);
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], User.prototype, "dob", void 0);
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], User.prototype, "isBlockedUntil", void 0);
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", Boolean)
], User.prototype, "isVerified", void 0);
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], User.prototype, "emailVerifiedAt", void 0);
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], User.prototype, "phoneNoVerifiedAt", void 0);
_ts_decorate([
    (0, _core.Property)({
        groups: [
            'public'
        ]
    })
], User.prototype, "joinedAt", void 0);
_ts_decorate([
    (0, _core.Property)({
        onUpdate: ()=>new Date()
    })
], User.prototype, "updatedAt", void 0);
_ts_decorate([
    (0, _core.OneToOne)(()=>_.BillingAddress, (ba)=>ba.user),
    _ts_metadata("design:type", typeof _.BillingAddress === "undefined" ? Object : _.BillingAddress)
], User.prototype, "billingAddress", void 0);
_ts_decorate([
    (0, _core.OneToMany)(()=>_.ShippingAddress, (sa)=>sa.user)
], User.prototype, "shippingAddresses", void 0);
_ts_decorate([
    (0, _core.OneToMany)(()=>_.UserBadge, (ub)=>ub.user)
], User.prototype, "badges", void 0);
_ts_decorate([
    (0, _core.ManyToMany)()
], User.prototype, "communities", void 0);
_ts_decorate([
    (0, _core.OneToMany)(()=>_.Follower, (f)=>f.follower, {
        lazy: true
    })
], User.prototype, "followers", void 0);
_ts_decorate([
    (0, _core.OneToMany)(()=>_.Follower, (f)=>f.following, {
        lazy: true
    })
], User.prototype, "following", void 0);
_ts_decorate([
    (0, _core.OneToMany)(()=>_.SocialAccount, (sa)=>sa.user)
], User.prototype, "socialAccounts", void 0);
_ts_decorate([
    (0, _core.OneToMany)(()=>_.UserChallenge, (uc)=>uc.user)
], User.prototype, "challenges", void 0);
_ts_decorate([
    (0, _core.BeforeCreate)(),
    (0, _core.BeforeUpdate)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _core.EventArgs === "undefined" ? Object : _core.EventArgs
    ]),
    _ts_metadata("design:returntype", Promise)
], User.prototype, "hashPassword", null);
User = _ts_decorate([
    (0, _core.Entity)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Partial === "undefined" ? Object : Partial
    ])
], User);

//# sourceMappingURL=user.entity.js.map