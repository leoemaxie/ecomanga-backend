"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ProfileService", {
    enumerable: true,
    get: function() {
        return ProfileService;
    }
});
const _common = require("@nestjs/common");
const _postgresql = require("@mikro-orm/postgresql");
const _services = require("../common/services");
const _userservice = require("../user/user.service");
const _entities = require("../entities");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
let ProfileService = class ProfileService {
    async getFollowers(user) {
        return user.followers.getItems();
    }
    async getFollowing(user) {
        return user.following.getItems();
    }
    async follow(user, username) {
        const userToFollow = await this.userService.findByUsername(username);
        const newFollower = new _entities.Follower(user, userToFollow);
        user.following.add(newFollower);
        await this.em.flush();
        return newFollower;
    }
    async unfollow(user, username) {
        const userToUnfollow = await this.userService.findByUsername(username);
        const follower = user.following.getItems().find((f)=>f.following.id === userToUnfollow.id);
        if (!follower) {
            throw new _common.NotFoundException('User not found');
        }
        user.following.remove(follower);
        await this.em.flush();
        return follower;
    }
    async getBadges(user) {
        return user.badges.getItems();
    }
    async addBadge(user, badgeId) {
        const badge = await this.em.findOne(_entities.Badge, badgeId);
        if (!_entities.Badge) {
            throw new _common.NotFoundException('Badge not found');
        }
        const userBadge = new _entities.UserBadge(user, badge);
        user.badges.add(userBadge);
        await this.em.flush();
        return badge;
    }
    async getCommunities(user) {
        return user.communities.getItems();
    }
    async getSocialAccounts(user) {
        return user.socialAccounts.getItems();
    }
    async getBillingAddress(user) {
        return user.billingAddress;
    }
    async getShippingAddresses(user) {
        return user.shippingAddresses.getItems();
    }
    async updateBillingAddress(user, data) {
        user.billingAddress = data;
        await this.em.flush();
        return user.billingAddress;
    }
    async addShippingAddress(user, data) {
        user.shippingAddresses.add(data);
        await this.em.flush();
        return data;
    }
    async getChallenges(user) {
        return user.challenges.getItems();
    }
    constructor(em, hs, userService){
        this.em = em;
        this.hs = hs;
        this.userService = userService;
    }
};
_ts_decorate([
    (0, _postgresql.Transactional)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _entities.User === "undefined" ? Object : _entities.User,
        Number
    ]),
    _ts_metadata("design:returntype", Promise)
], ProfileService.prototype, "addBadge", null);
ProfileService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _postgresql.EntityManager === "undefined" ? Object : _postgresql.EntityManager,
        typeof _services.HelperService === "undefined" ? Object : _services.HelperService,
        typeof _userservice.UserService === "undefined" ? Object : _userservice.UserService
    ])
], ProfileService);

//# sourceMappingURL=profile.service.js.map