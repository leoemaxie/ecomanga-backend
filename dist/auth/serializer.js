"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SessionSerializer", {
    enumerable: true,
    get: function() {
        return SessionSerializer;
    }
});
const _passport = require("@nestjs/passport");
const _common = require("@nestjs/common");
const _userservice = require("../user/user.service");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
let SessionSerializer = class SessionSerializer extends _passport.PassportSerializer {
    serializeUser(user, done) {
        done(null, user);
    }
    async deserializeUser(user, done) {
        const foundUser = await this.userService.findById(user.userId);
        if (!foundUser) {
            return done(new Error('User not found'), null);
        }
        done(null, foundUser);
    }
    constructor(userService){
        super(), this.userService = userService;
    }
};
SessionSerializer = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _userservice.UserService === "undefined" ? Object : _userservice.UserService
    ])
], SessionSerializer);

//# sourceMappingURL=serializer.js.map