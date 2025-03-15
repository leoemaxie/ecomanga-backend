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
exports.ProfileService = void 0;
const common_1 = require("@nestjs/common");
const postgresql_1 = require("@mikro-orm/postgresql");
const services_1 = require("../common/services");
const user_service_1 = require("../user/user.service");
const entities_1 = require("../entities");
const dto_1 = require("../user/dto");
let ProfileService = class ProfileService {
    em;
    hs;
    userService;
    constructor(em, hs, userService) {
        this.em = em;
        this.hs = hs;
        this.userService = userService;
    }
    async getFollowers(user) {
        return user.followers.getItems();
    }
    async getFollowing(user) {
        return user.following.getItems();
    }
    async follow(user, username) {
        const fields = this.hs.getFieldsFromDto(entities_1.User, dto_1.GetUserDto);
        const userToFollow = await this.em.findOneOrFail(entities_1.User, { username }, {
            fields,
        });
        if (userToFollow.id === user.id) {
            throw new common_1.BadRequestException('Cannot follow self');
        }
        if (user.following.isInitialized() &&
            user.following.getItems().some((f) => f.follower.id === userToFollow.id)) {
            throw new common_1.BadRequestException('Already following');
        }
        const newFollower = new entities_1.Follower(userToFollow);
        user.following.add(newFollower);
        await this.em.flush();
        return newFollower;
    }
    async unfollow(user, username) {
        const follower = user.following.init({
            where: {
                follower: { username },
            },
        });
        if (!follower) {
            throw new common_1.BadRequestException('User is not following');
        }
        await this.em.removeAndFlush(follower);
    }
    async getBadges(user) {
        return user.badges.init({ populate: false });
    }
    async addBadge(user, badgeId) {
        const badge = await this.em.findOneOrFail(entities_1.Badge, badgeId);
        const userBadge = new entities_1.UserBadge(user, badge);
        user.badges.add(userBadge);
        await this.em.flush();
        return badge;
    }
    async getCommunities(user) {
        return user.communities.init({ populate: false });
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
};
exports.ProfileService = ProfileService;
__decorate([
    (0, postgresql_1.Transactional)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [entities_1.User, Number]),
    __metadata("design:returntype", Promise)
], ProfileService.prototype, "addBadge", null);
exports.ProfileService = ProfileService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager,
        services_1.HelperService,
        user_service_1.UserService])
], ProfileService);
//# sourceMappingURL=profile.service.js.map