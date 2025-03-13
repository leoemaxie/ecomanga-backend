"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "GoogleStrategy", {
    enumerable: true,
    get: function() {
        return GoogleStrategy;
    }
});
const _postgresql = require("@mikro-orm/postgresql");
const _common = require("@nestjs/common");
const _passport = require("@nestjs/passport");
const _passportgoogleoauth20 = require("passport-google-oauth20");
const _userservice = require("../../user/user.service");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
let GoogleStrategy = class GoogleStrategy extends (0, _passport.PassportStrategy)(_passportgoogleoauth20.Strategy, 'google') {
    async validate(accessToken, refreshToken, profile, done) {
        const { name, emails, photos, phoneNo, id } = profile;
        const email = emails[0].value;
    // const userWithSocialAccount = await this.userService.findBySocialAccount(id);
    // if (userWithSocialAccount) {
    //   return done(null, userWithSocialAccount);
    // }
    // let user = await this.userService.findByEmail(email);
    // if (!user) {
    //   const newUser = {
    //     email,
    //     firstName: name.givenName,
    //     lastName: name.familyName,
    //     picture: photos[0].value,
    //     phoneNo,
    //   };
    //   user = await this.userService.createSocialUser(newUser);
    // }
    // this.userService.addSocialAccount(user, { provider: 'google', providerId: id });
    //   done(null, user);
    }
    constructor(userService, em){
        super({
            clientID: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            callbackURL: process.env.GOOGLE_REDIRECT_URL,
            scope: [
                'email',
                'profile'
            ]
        }), this.userService = userService, this.em = em;
    }
};
GoogleStrategy = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _userservice.UserService === "undefined" ? Object : _userservice.UserService,
        typeof _postgresql.EntityManager === "undefined" ? Object : _postgresql.EntityManager
    ])
], GoogleStrategy);

//# sourceMappingURL=google.strategy.js.map