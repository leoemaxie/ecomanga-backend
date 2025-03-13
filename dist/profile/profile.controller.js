"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ProfileController", {
    enumerable: true,
    get: function() {
        return ProfileController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../common/decorators");
const _entities = require("../entities");
const _profileservice = require("./profile.service");
const _postservice = require("../post/post.service");
const _userservice = require("../user/user.service");
const _paymentservice = require("../payment/payment.service");
const _utils = require("../common/utils");
const _dto = require("../payment/dto");
const _dto1 = require("./dto");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
function _ts_param(paramIndex, decorator) {
    return function(target, key) {
        decorator(target, key, paramIndex);
    };
}
let ProfileController = class ProfileController {
    getProfile(user) {
        return user;
    }
    updatePicture(user, file) {
        return this.userService.uploadPicture(user, file);
    }
    removePicture(user) {
        return this.userService.removePicture(user);
    }
    // @Get('posts')
    // @ApiOperation({ summary: 'Get all posts by the user' })
    // getPosts(
    //   @User('id') userId: number) {
    //   return this.postService.findAll(req, query, userId);
    // }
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
    constructor(profileService, paymentService, postService, userService){
        this.profileService = profileService;
        this.paymentService = paymentService;
        this.postService = postService;
        this.userService = userService;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _swagger.ApiOperation)({
        summary: 'Get the user profile'
    }),
    (0, _decorators.ApiDataResponse)(_dto1.GetProfileDto),
    _ts_param(0, (0, _decorators.User)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _entities.User === "undefined" ? Object : _entities.User
    ]),
    _ts_metadata("design:returntype", void 0)
], ProfileController.prototype, "getProfile", null);
_ts_decorate([
    (0, _common.Patch)('picture'),
    (0, _decorators.FileUpload)({
        summary: 'Update a user profile picture',
        description: 'Image (JPEG or PNG, max size: 2MB)'
    }),
    _ts_param(0, (0, _decorators.User)()),
    _ts_param(1, (0, _common.UploadedFile)((0, _utils.FileValidator)(/jpe?g|png/))),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _entities.User === "undefined" ? Object : _entities.User,
        typeof Express === "undefined" || typeof Express.Multer === "undefined" || typeof Express.Multer.File === "undefined" ? Object : Express.Multer.File
    ]),
    _ts_metadata("design:returntype", void 0)
], ProfileController.prototype, "updatePicture", null);
_ts_decorate([
    (0, _common.Delete)('picture'),
    (0, _decorators.NoContent)({
        summary: 'Delete a user profile picture',
        description: 'Picture deleted successfully'
    }),
    _ts_param(0, (0, _decorators.User)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _entities.User === "undefined" ? Object : _entities.User
    ]),
    _ts_metadata("design:returntype", void 0)
], ProfileController.prototype, "removePicture", null);
_ts_decorate([
    (0, _common.Get)('following'),
    (0, _swagger.ApiOperation)({
        summary: 'Get all users followed by the user'
    }),
    (0, _decorators.ApiPaginatedResponse)(_entities.User),
    _ts_param(0, (0, _decorators.User)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _entities.User === "undefined" ? Object : _entities.User
    ]),
    _ts_metadata("design:returntype", void 0)
], ProfileController.prototype, "getFollowing", null);
_ts_decorate([
    (0, _common.Get)('followers'),
    (0, _swagger.ApiOperation)({
        summary: 'Get all followers of the user'
    }),
    (0, _decorators.ApiPaginatedResponse)(_entities.User),
    _ts_param(0, (0, _decorators.User)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _entities.User === "undefined" ? Object : _entities.User
    ]),
    _ts_metadata("design:returntype", void 0)
], ProfileController.prototype, "getFollowers", null);
_ts_decorate([
    (0, _common.Post)('follow/:username'),
    (0, _swagger.ApiOperation)({
        summary: 'Follow a user'
    }),
    (0, _decorators.ApiDataResponse)(_entities.Follower),
    _ts_param(0, (0, _decorators.User)()),
    _ts_param(1, (0, _common.Param)('username')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _entities.User === "undefined" ? Object : _entities.User,
        String
    ]),
    _ts_metadata("design:returntype", void 0)
], ProfileController.prototype, "followUser", null);
_ts_decorate([
    (0, _common.Delete)('unfollow/:username'),
    (0, _swagger.ApiOperation)({
        summary: 'Unfollow a user'
    }),
    (0, _decorators.ApiDataResponse)(_entities.Follower),
    _ts_param(0, (0, _decorators.User)()),
    _ts_param(1, (0, _common.Param)('username')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _entities.User === "undefined" ? Object : _entities.User,
        String
    ]),
    _ts_metadata("design:returntype", void 0)
], ProfileController.prototype, "unfollowUser", null);
_ts_decorate([
    (0, _common.Get)('badges'),
    (0, _swagger.ApiOperation)({
        summary: 'Get all badges of the user'
    }),
    (0, _decorators.ApiPaginatedResponse)(_entities.UserBadge),
    _ts_param(0, (0, _decorators.User)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _entities.User === "undefined" ? Object : _entities.User
    ]),
    _ts_metadata("design:returntype", void 0)
], ProfileController.prototype, "getBadges", null);
_ts_decorate([
    (0, _common.Post)('payment/method'),
    (0, _swagger.ApiOperation)({
        summary: 'Add a payment method'
    }),
    (0, _decorators.ApiPaginatedResponse)(_entities.PaymentMethod),
    _ts_param(0, (0, _decorators.User)()),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _entities.User === "undefined" ? Object : _entities.User,
        typeof _dto.AddPaymentMethodDto === "undefined" ? Object : _dto.AddPaymentMethodDto
    ]),
    _ts_metadata("design:returntype", void 0)
], ProfileController.prototype, "addPaymentMethod", null);
_ts_decorate([
    (0, _common.Get)('payment/method'),
    (0, _swagger.ApiOperation)({
        summary: 'Get all payment methods'
    }),
    (0, _decorators.ApiDataResponse)(_entities.PaymentMethod),
    _ts_param(0, (0, _decorators.User)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], ProfileController.prototype, "getPaymentMethods", null);
_ts_decorate([
    (0, _common.Get)('payment/method/:id'),
    (0, _swagger.ApiOperation)({
        summary: 'Get a payment method'
    }),
    (0, _decorators.ApiDataResponse)(_entities.PaymentMethod),
    _ts_param(0, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_param(1, (0, _decorators.User)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], ProfileController.prototype, "getPaymentMethod", null);
_ts_decorate([
    (0, _common.Delete)('payment/method/:id'),
    (0, _swagger.ApiOperation)({
        summary: 'Remove a payment method'
    }),
    (0, _decorators.ApiDataResponse)(_entities.PaymentMethod),
    _ts_param(0, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_param(1, (0, _decorators.User)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], ProfileController.prototype, "removePaymentMethod", null);
_ts_decorate([
    (0, _common.Get)('communities'),
    (0, _swagger.ApiOperation)({
        summary: 'Get all communities joined by the user'
    }),
    (0, _decorators.ApiPaginatedResponse)(_entities.Community),
    _ts_param(0, (0, _decorators.User)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _entities.User === "undefined" ? Object : _entities.User
    ]),
    _ts_metadata("design:returntype", void 0)
], ProfileController.prototype, "getCommunities", null);
_ts_decorate([
    (0, _common.Get)('challenge'),
    (0, _swagger.ApiOperation)({
        summary: 'Get all challenges created by the user'
    }),
    (0, _decorators.ApiPaginatedResponse)(_entities.Community),
    _ts_param(0, (0, _decorators.User)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _entities.User === "undefined" ? Object : _entities.User
    ]),
    _ts_metadata("design:returntype", void 0)
], ProfileController.prototype, "getChallenges", null);
_ts_decorate([
    (0, _common.Get)('social-accounts'),
    (0, _swagger.ApiOperation)({
        summary: 'Get all social accounts of the user'
    }),
    (0, _decorators.ApiPaginatedResponse)(_entities.SocialAccount),
    _ts_param(0, (0, _decorators.User)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _entities.User === "undefined" ? Object : _entities.User
    ]),
    _ts_metadata("design:returntype", void 0)
], ProfileController.prototype, "getSocialAccounts", null);
_ts_decorate([
    (0, _common.Patch)('payment/method/:id'),
    (0, _swagger.ApiOperation)({
        summary: 'Update a payment method'
    }),
    (0, _decorators.ApiDataResponse)(_entities.PaymentMethod),
    _ts_param(0, (0, _common.Param)('id', _common.ParseIntPipe)),
    _ts_param(1, (0, _decorators.User)('id')),
    _ts_param(2, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number,
        Number,
        typeof _dto.UpdatePaymentMethodDto === "undefined" ? Object : _dto.UpdatePaymentMethodDto
    ]),
    _ts_metadata("design:returntype", void 0)
], ProfileController.prototype, "updatePaymentMethod", null);
_ts_decorate([
    (0, _common.Get)('payment/invoices'),
    (0, _swagger.ApiOperation)({
        summary: 'Get all invoices'
    }),
    (0, _decorators.ApiPaginatedResponse)(_entities.Payment),
    _ts_param(0, (0, _decorators.User)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number
    ]),
    _ts_metadata("design:returntype", void 0)
], ProfileController.prototype, "getInvoices", null);
_ts_decorate([
    (0, _common.Get)('address/shipping'),
    (0, _swagger.ApiOperation)({
        summary: 'Get the shipping address'
    }),
    (0, _decorators.ApiPaginatedResponse)(_entities.ShippingAddress),
    _ts_param(0, (0, _decorators.User)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _entities.User === "undefined" ? Object : _entities.User
    ]),
    _ts_metadata("design:returntype", void 0)
], ProfileController.prototype, "getShippingAddress", null);
ProfileController = _ts_decorate([
    (0, _common.Controller)('profile'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _profileservice.ProfileService === "undefined" ? Object : _profileservice.ProfileService,
        typeof _paymentservice.PaymentService === "undefined" ? Object : _paymentservice.PaymentService,
        typeof _postservice.PostService === "undefined" ? Object : _postservice.PostService,
        typeof _userservice.UserService === "undefined" ? Object : _userservice.UserService
    ])
], ProfileController);

//# sourceMappingURL=profile.controller.js.map