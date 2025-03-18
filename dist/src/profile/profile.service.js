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
const dto_2 = require("./dto");
let ProfileService = class ProfileService {
    em;
    hs;
    userService;
    constructor(em, hs, userService) {
        this.em = em;
        this.hs = hs;
        this.userService = userService;
    }
    async getProfile(user) {
        const fields = this.hs.getFieldsFromDto(entities_1.User, dto_2.GetProfileDto);
        const profile = {};
        for (const field of fields) {
            profile[field] = user[field];
        }
        return {
            ...profile,
            followerCount: await user.followers.loadCount(),
            followingCount: await user.following.loadCount(),
            challengeCount: await user.challenges.loadCount(),
            badgeCount: await user.badges.loadCount(),
        };
    }
    async getFollowers(user) {
        const fields = this.hs.getFieldsFromDto(entities_1.User, dto_1.GetUserDto);
        return user.followers.loadItems({ fields });
    }
    async getFollowing(user) {
        return user.following.loadItems();
    }
    async follow(user, username) {
        const fields = this.hs.getFieldsFromDto(entities_1.User, dto_1.GetUserDto);
        const userToFollow = await this.em.findOneOrFail(entities_1.User, { username }, { fields });
        if (userToFollow.id === user.id) {
            throw new common_1.BadRequestException('Cannot follow self');
        }
        if (await user.following.loadCount({
            where: { follower: { username } },
            refresh: true,
        })) {
            throw new common_1.BadRequestException('Already following');
        }
        user.following.add(new entities_1.Follower(userToFollow));
        userToFollow.followers.add(new entities_1.Follower(user));
        await this.em.flush();
        return userToFollow;
    }
    async unfollow(user, username) {
        const follower = await user.following.load({
            where: { follower: { username } },
        });
        if (!follower) {
            throw new common_1.BadRequestException('User is not following');
        }
        follower[0].follower.followers.remove(follower[0]);
        user.following.remove(follower[0]);
        await this.em.flush();
    }
    async getBadges(user) {
        return user.badges.loadItems({ populate: false });
    }
    async addBadge(user, badgeId) {
        const badge = await this.em.findOneOrFail(entities_1.Badge, badgeId);
        const userBadge = new entities_1.UserBadge(user, badge);
        user.badges.add(userBadge);
        await this.em.flush();
        return badge;
    }
    async getCommunities(user) {
        return user.communities.load({ populate: false });
    }
    async getSocialAccounts(user) {
        return user.socialAccounts.load({ populate: false });
    }
    async getBillingAddress(user) {
        return this.em.findOne(entities_1.BillingAddress, { user: user.id });
    }
    S;
    async getShippingAddresses(user) {
        return user.shippingAddresses.load();
    }
    async updateBillingAddress(user, dto) {
        let billingAddress = await this.em.findOne(entities_1.BillingAddress, {
            user: user.id,
        });
        if (!billingAddress) {
            billingAddress = new entities_1.BillingAddress(dto, user);
            user.billingAddress = billingAddress;
        }
        else {
            this.em.assign(billingAddress.address, dto);
        }
        user.billingAddress = billingAddress;
        await this.em.flush();
        return billingAddress;
    }
    async removeBillingAddress(user) {
        user.billingAddress = null;
        await this.em.flush();
    }
    async addShippingAddress(user, dto) {
        const address = new entities_1.ShippingAddress(dto, user);
        user.shippingAddresses.add(address);
        await this.em.flush();
        return address;
    }
    async updateShippingAddress(user, addressId, dto) {
        const address = await user.shippingAddresses.load({
            where: { id: addressId },
        });
        if (!address) {
            throw new common_1.NotFoundException('Address not found');
        }
        this.em.assign(address[0].address, dto);
        await this.em.flush();
        return user.shippingAddresses.load({ where: { id: addressId } });
    }
    async removeShippingAddress(user, addressId) {
        const address = await user.shippingAddresses.load({
            where: { id: addressId },
        });
        if (!address) {
            throw new common_1.NotFoundException('Address not found');
        }
        user.shippingAddresses.remove(address);
        await this.em.flush();
        return address;
    }
    async getChallenges(user) {
        return user.challenges.load({ populate: false });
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