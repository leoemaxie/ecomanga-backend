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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfileController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const decorators_1 = require("../common/decorators");
const entities_1 = require("../entities");
const profile_service_1 = require("./profile.service");
const post_service_1 = require("../post/post.service");
const payment_service_1 = require("../payment/payment.service");
const utils_1 = require("../common/utils");
const decorators_2 = require("../common/decorators");
const dto_1 = require("../payment/dto");
const dto_2 = require("./dto");
const dto_3 = require("../common/dto");
const dto_4 = require("../post/dto");
const dto_5 = require("../user/dto");
const services_1 = require("../common/services");
const dto_6 = require("../community/dto");
const dto_7 = require("../badge/dto");
let ProfileController = class ProfileController {
    profileService;
    paymentService;
    postService;
    fs;
    constructor(profileService, paymentService, postService, fs) {
        this.profileService = profileService;
        this.paymentService = paymentService;
        this.postService = postService;
        this.fs = fs;
    }
    getProfile(user) {
        return this.profileService.getProfile(user);
    }
    updatePicture(user, file) {
        return this.fs.upload(user, user.id, 'picture', file);
    }
    removePicture(user) {
        return this.fs.remove(user, user.picture, 'picture');
    }
    getPosts(query, userId) {
        return this.postService.findAll(query, userId);
    }
    getFollowing(user) {
        return this.profileService.getFollowing(user);
    }
    getFollowers(user) {
        return this.profileService.getFollowers(user);
    }
    followUser(user, username) {
        return this.profileService.follow(user, username);
    }
    unfollowUser(user, username) {
        return this.profileService.unfollow(user, username);
    }
    getBadges(user) {
        return this.profileService.getBadges(user);
    }
    addPaymentMethod(user, dto) {
        return this.paymentService.addPaymentMethod(dto, user);
    }
    getPaymentMethods(userId) {
        return this.paymentService.getPaymentMethods(userId);
    }
    getPaymentMethod(id, userId) {
        return this.paymentService.getPaymentMethod(id, userId);
    }
    removePaymentMethod(id, userId) {
        return this.paymentService.removePaymentMethod(id, userId);
    }
    getCommunities(user) {
        return this.profileService.getCommunities(user);
    }
    getCommunityPosts(id, query, userId) {
        return this.postService.findAll(query, userId);
    }
    getChallenges(user) {
        return this.profileService.getChallenges(user);
    }
    getSocialAccounts(user) {
        return this.profileService.getSocialAccounts(user);
    }
    updatePaymentMethod(id, userId, dto) {
        return this.paymentService.updatePaymentMethod(id, dto, userId);
    }
    getInvoices(userId) {
        return this.paymentService.findAll(userId);
    }
    getShippingAddress(user) {
        return this.profileService.getShippingAddresses(user);
    }
    addShippingAddress(user, dto) {
        return this.profileService.addShippingAddress(user, dto);
    }
    updateShippingAddress(user, addressId, dto) {
        return this.profileService.updateShippingAddress(user, addressId, dto);
    }
    removeShippingAddress(user, addressId) {
        return this.profileService.removeShippingAddress(user, addressId);
    }
    getBillingAddress(user) {
        return this.profileService.getBillingAddress(user);
    }
    updateBillingAddress(user, dto) {
        return this.profileService.updateBillingAddress(user, dto);
    }
    removeBillingAddress(user) {
        return this.profileService.removeBillingAddress(user);
    }
};
exports.ProfileController = ProfileController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get the user profile' }),
    (0, decorators_2.ApiDataResponse)(dto_2.GetProfileDto),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.User)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [entities_1.User]),
    __metadata("design:returntype", void 0)
], ProfileController.prototype, "getProfile", null);
__decorate([
    (0, common_1.Put)('picture'),
    (0, decorators_2.FileUpload)({
        summary: 'Update a user profile picture',
        description: 'Image (JPEG or PNG, max size: 2MB)',
    }),
    (0, decorators_2.ApiDataResponse)(dto_3.FileUploadResponseDto),
    openapi.ApiResponse({ status: 200, type: require("../common/dto/file-upload.dto").FileUploadResponseDto }),
    __param(0, (0, decorators_1.User)()),
    __param(1, (0, common_1.UploadedFile)((0, utils_1.FileValidator)(/jpe?g|png/))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [entities_1.User, Object]),
    __metadata("design:returntype", void 0)
], ProfileController.prototype, "updatePicture", null);
__decorate([
    (0, common_1.Delete)('picture'),
    (0, decorators_2.NoContent)({
        summary: 'Delete a user profile picture',
        description: 'Picture deleted successfully',
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.User)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [entities_1.User]),
    __metadata("design:returntype", void 0)
], ProfileController.prototype, "removePicture", null);
__decorate([
    (0, common_1.Get)('posts'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all posts by the user' }),
    (0, decorators_1.ApiPaginatedResponse)(dto_4.ListPostDto),
    openapi.ApiResponse({ status: 200, type: [Object] }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, decorators_1.User)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dto_4.PostQueryDto, Number]),
    __metadata("design:returntype", void 0)
], ProfileController.prototype, "getPosts", null);
__decorate([
    (0, common_1.Get)('following'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all users followed by the user' }),
    (0, decorators_1.ApiPaginatedResponse)(dto_5.GetUserDto),
    openapi.ApiResponse({ status: 200, type: [Object] }),
    __param(0, (0, decorators_1.User)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [entities_1.User]),
    __metadata("design:returntype", void 0)
], ProfileController.prototype, "getFollowing", null);
__decorate([
    (0, common_1.Get)('followers'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all followers of the user' }),
    (0, decorators_1.ApiPaginatedResponse)(dto_5.GetUserDto),
    openapi.ApiResponse({ status: 200, type: [Object] }),
    __param(0, (0, decorators_1.User)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [entities_1.User]),
    __metadata("design:returntype", void 0)
], ProfileController.prototype, "getFollowers", null);
__decorate([
    (0, common_1.Post)('follow/:username'),
    (0, swagger_1.ApiOperation)({ summary: 'Follow a user' }),
    (0, decorators_2.ApiDataResponse)(dto_5.GetUserDto),
    openapi.ApiResponse({ status: 201, type: Object }),
    __param(0, (0, decorators_1.User)()),
    __param(1, (0, common_1.Param)('username')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [entities_1.User, String]),
    __metadata("design:returntype", void 0)
], ProfileController.prototype, "followUser", null);
__decorate([
    (0, common_1.Delete)('unfollow/:username'),
    (0, swagger_1.ApiOperation)({ summary: 'Unfollow a user' }),
    (0, decorators_2.NoContent)({
        description: 'User unfollowed successfully',
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.User)()),
    __param(1, (0, common_1.Param)('username')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [entities_1.User, String]),
    __metadata("design:returntype", void 0)
], ProfileController.prototype, "unfollowUser", null);
__decorate([
    (0, common_1.Get)('badges'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all badges of the user' }),
    (0, decorators_1.ApiPaginatedResponse)(dto_7.GetBadgeDto),
    openapi.ApiResponse({ status: 200, type: [Object] }),
    __param(0, (0, decorators_1.User)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [entities_1.User]),
    __metadata("design:returntype", void 0)
], ProfileController.prototype, "getBadges", null);
__decorate([
    (0, common_1.Post)('payment/method'),
    (0, swagger_1.ApiOperation)({ summary: 'Add a payment method' }),
    (0, decorators_2.ApiDataResponse)(dto_1.GetPaymentMethodDto),
    openapi.ApiResponse({ status: 201, type: require("../entities/payment-method.entity").PaymentMethod }),
    __param(0, (0, decorators_1.User)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [entities_1.User, dto_1.AddPaymentMethodDto]),
    __metadata("design:returntype", void 0)
], ProfileController.prototype, "addPaymentMethod", null);
__decorate([
    (0, common_1.Get)('payment/method'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all payment methods' }),
    (0, decorators_1.ApiPaginatedResponse)(dto_1.GetPaymentMethodDto),
    openapi.ApiResponse({ status: 200, type: [require("../entities/payment-method.entity").PaymentMethod] }),
    __param(0, (0, decorators_1.User)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ProfileController.prototype, "getPaymentMethods", null);
__decorate([
    (0, common_1.Get)('payment/method/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get a payment method' }),
    (0, decorators_2.ApiDataResponse)(dto_1.GetPaymentMethodDto),
    openapi.ApiResponse({ status: 200, type: require("../entities/payment-method.entity").PaymentMethod }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, decorators_1.User)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], ProfileController.prototype, "getPaymentMethod", null);
__decorate([
    (0, common_1.Delete)('payment/method/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Remove a payment method' }),
    (0, decorators_2.NoContent)({
        description: 'Payment method removed successfully',
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, decorators_1.User)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], ProfileController.prototype, "removePaymentMethod", null);
__decorate([
    (0, common_1.Get)('communities'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all communities joined by the user' }),
    (0, decorators_1.ApiPaginatedResponse)(dto_6.GetCommunityDto),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.User)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [entities_1.User]),
    __metadata("design:returntype", void 0)
], ProfileController.prototype, "getCommunities", null);
__decorate([
    (0, common_1.Get)('communities/:id/posts'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all posts in a community' }),
    (0, decorators_1.ApiPaginatedResponse)(dto_4.ListPostDto),
    openapi.ApiResponse({ status: 200, type: [Object] }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Query)()),
    __param(2, (0, decorators_1.User)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, dto_4.PostQueryDto, Number]),
    __metadata("design:returntype", void 0)
], ProfileController.prototype, "getCommunityPosts", null);
__decorate([
    (0, common_1.Get)('challenges'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all challenges created by the user' }),
    (0, decorators_1.ApiPaginatedResponse)(dto_6.GetCommunityDto),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.User)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [entities_1.User]),
    __metadata("design:returntype", void 0)
], ProfileController.prototype, "getChallenges", null);
__decorate([
    (0, common_1.Get)('social-accounts'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all social accounts of the user' }),
    (0, decorators_1.ApiPaginatedResponse)(dto_2.GetSocialAccountDto),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.User)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [entities_1.User]),
    __metadata("design:returntype", void 0)
], ProfileController.prototype, "getSocialAccounts", null);
__decorate([
    (0, common_1.Patch)('payment/method/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Update a payment method' }),
    (0, decorators_2.ApiDataResponse)(dto_1.GetPaymentMethodDto),
    openapi.ApiResponse({ status: 200, type: require("../entities/payment-method.entity").PaymentMethod }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, decorators_1.User)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, dto_1.UpdatePaymentMethodDto]),
    __metadata("design:returntype", void 0)
], ProfileController.prototype, "updatePaymentMethod", null);
__decorate([
    (0, common_1.Get)('payment/invoices'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all invoices' }),
    (0, decorators_1.ApiPaginatedResponse)(dto_1.GetPaymentDto),
    openapi.ApiResponse({ status: 200, type: [require("../entities/payment.entity").Payment] }),
    __param(0, (0, decorators_1.User)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ProfileController.prototype, "getInvoices", null);
__decorate([
    (0, common_1.Get)('address/shipping'),
    (0, swagger_1.ApiOperation)({ summary: 'Get the shipping address' }),
    (0, decorators_1.ApiPaginatedResponse)(dto_2.GetAddressDto),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.User)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [entities_1.User]),
    __metadata("design:returntype", void 0)
], ProfileController.prototype, "getShippingAddress", null);
__decorate([
    (0, common_1.Post)('address/shipping'),
    (0, swagger_1.ApiOperation)({ summary: 'Add a shipping address' }),
    (0, decorators_2.ApiDataResponse)(dto_2.GetAddressDto),
    openapi.ApiResponse({ status: 201, type: require("../entities/shipping-address.entity").ShippingAddress }),
    __param(0, (0, decorators_1.User)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [entities_1.User, dto_2.CreateAddressDto]),
    __metadata("design:returntype", void 0)
], ProfileController.prototype, "addShippingAddress", null);
__decorate([
    (0, common_1.Patch)('address/shipping/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Update a shipping address' }),
    (0, decorators_2.ApiDataResponse)(dto_2.GetAddressDto),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.User)()),
    __param(1, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [entities_1.User, Number, dto_2.CreateAddressDto]),
    __metadata("design:returntype", void 0)
], ProfileController.prototype, "updateShippingAddress", null);
__decorate([
    (0, common_1.Delete)('address/shipping/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Remove a shipping address' }),
    (0, decorators_2.NoContent)({
        description: 'Shipping address removed successfully',
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.User)()),
    __param(1, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [entities_1.User, Number]),
    __metadata("design:returntype", void 0)
], ProfileController.prototype, "removeShippingAddress", null);
__decorate([
    (0, common_1.Get)('address/billing'),
    (0, swagger_1.ApiOperation)({ summary: 'Get the billing address' }),
    (0, decorators_2.ApiDataResponse)(dto_2.GetAddressDto),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, decorators_1.User)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [entities_1.User]),
    __metadata("design:returntype", void 0)
], ProfileController.prototype, "getBillingAddress", null);
__decorate([
    (0, common_1.Put)('address/billing'),
    (0, swagger_1.ApiOperation)({ summary: 'Update the billing address' }),
    (0, decorators_2.ApiDataResponse)(dto_2.GetAddressDto),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, decorators_1.User)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [entities_1.User,
        dto_2.CreateAddressDto]),
    __metadata("design:returntype", void 0)
], ProfileController.prototype, "updateBillingAddress", null);
__decorate([
    (0, common_1.Delete)('address/billing'),
    (0, swagger_1.ApiOperation)({ summary: 'Remove the billing address' }),
    (0, decorators_2.NoContent)({
        description: 'Billing address removed successfully',
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.User)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [entities_1.User]),
    __metadata("design:returntype", void 0)
], ProfileController.prototype, "removeBillingAddress", null);
exports.ProfileController = ProfileController = __decorate([
    (0, common_1.Controller)('profile'),
    __metadata("design:paramtypes", [profile_service_1.ProfileService,
        payment_service_1.PaymentService,
        post_service_1.PostService,
        services_1.FileService])
], ProfileController);
//# sourceMappingURL=profile.controller.js.map