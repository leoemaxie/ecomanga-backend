"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "Token", {
    enumerable: true,
    get: function() {
        return Token;
    }
});
const _core = require("@mikro-orm/core");
const _crypto = /*#__PURE__*/ _interop_require_wildcard(require("crypto"));
const _argon2 = /*#__PURE__*/ _interop_require_wildcard(require("argon2"));
const _baseentity = require("./base.entity");
const _userentity = require("./user.entity");
const _constants = require("../common/constants");
function _getRequireWildcardCache(nodeInterop) {
    if (typeof WeakMap !== "function") return null;
    var cacheBabelInterop = new WeakMap();
    var cacheNodeInterop = new WeakMap();
    return (_getRequireWildcardCache = function(nodeInterop) {
        return nodeInterop ? cacheNodeInterop : cacheBabelInterop;
    })(nodeInterop);
}
function _interop_require_wildcard(obj, nodeInterop) {
    if (!nodeInterop && obj && obj.__esModule) {
        return obj;
    }
    if (obj === null || typeof obj !== "object" && typeof obj !== "function") {
        return {
            default: obj
        };
    }
    var cache = _getRequireWildcardCache(nodeInterop);
    if (cache && cache.has(obj)) {
        return cache.get(obj);
    }
    var newObj = {
        __proto__: null
    };
    var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for(var key in obj){
        if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) {
            var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;
            if (desc && (desc.get || desc.set)) {
                Object.defineProperty(newObj, key, desc);
            } else {
                newObj[key] = obj[key];
            }
        }
    }
    newObj.default = obj;
    if (cache) {
        cache.set(obj, newObj);
    }
    return newObj;
}
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
let Token = class Token extends _baseentity.Base {
    generateOtp() {
        const digest = _crypto.randomBytes(4).toString('hex');
        return (parseInt(digest, 16) % 1000000).toString().padStart(6, '0');
    }
    async hashOtp() {
        if (this.otp) {
            this.otp = await _argon2.hash(this.numericOtp);
        }
    }
    async verifyOtp(otp) {
        return _argon2.verify(this.otp, otp);
    }
    formatExpiresAt({ year = 'numeric', month = 'long', day = 'numeric', hour = 'numeric', minute = 'numeric', hour12 = true }) {
        return new Date(this.expiresAt).toLocaleString('en-US', {
            year,
            month,
            day,
            hour,
            minute,
            hour12
        });
    }
    constructor(partial){
        super(), this.otp = this.generateOtp(), this.count = 1, this.numericOtp = this.otp;
        this.expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 3);
        Object.assign(this, partial);
    }
};
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", String)
], Token.prototype, "otp", void 0);
_ts_decorate([
    (0, _core.Enum)(),
    _ts_metadata("design:type", typeof _constants.TokenType === "undefined" ? Object : _constants.TokenType)
], Token.prototype, "type", void 0);
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", Number)
], Token.prototype, "count", void 0);
_ts_decorate([
    (0, _core.Property)({
        persist: false
    }),
    _ts_metadata("design:type", String)
], Token.prototype, "numericOtp", void 0);
_ts_decorate([
    (0, _core.Property)(),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], Token.prototype, "expiresAt", void 0);
_ts_decorate([
    (0, _core.ManyToOne)({
        deleteRule: 'cascade'
    }),
    _ts_metadata("design:type", typeof _userentity.User === "undefined" ? Object : _userentity.User)
], Token.prototype, "user", void 0);
_ts_decorate([
    (0, _core.BeforeCreate)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], Token.prototype, "hashOtp", null);
Token = _ts_decorate([
    (0, _core.Entity)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Partial === "undefined" ? Object : Partial
    ])
], Token);

//# sourceMappingURL=token.entity.js.map