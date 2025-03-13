import { Follower, Payment, PaymentMethod, ShippingAddress, SocialAccount, UserBadge, User as UserEntity } from 'src/entities';
import { ProfileService } from './profile.service';
import { PostService } from 'src/post/post.service';
import { UserService } from 'src/user/user.service';
import { PaymentService } from 'src/payment/payment.service';
import { AddPaymentMethodDto, UpdatePaymentMethodDto } from 'src/payment/dto';
export declare class ProfileController {
    private readonly profileService;
    private readonly paymentService;
    private readonly postService;
    private readonly userService;
    constructor(profileService: ProfileService, paymentService: PaymentService, postService: PostService, userService: UserService);
    getProfile(user: UserEntity): {
        data: UserEntity;
    };
    updatePicture(user: UserEntity, file: Express.Multer.File): Promise<import("../common/dto").FileUploadResponseDto>;
    removePicture(user: UserEntity): Promise<void>;
    getFollowing(user: UserEntity): Promise<Follower[]>;
    getFollowers(user: UserEntity): Promise<Follower[]>;
    followUser(user: UserEntity, username: string): Promise<Follower>;
    unfollowUser(user: UserEntity, username: string): Promise<Follower>;
    getBadges(user: UserEntity): Promise<UserBadge[]>;
    addPaymentMethod(user: UserEntity, dto: AddPaymentMethodDto): Promise<PaymentMethod>;
    getPaymentMethods(userId: number): Promise<PaymentMethod[]>;
    getPaymentMethod(id: number, userId: number): Promise<PaymentMethod>;
    removePaymentMethod(id: number, userId: number): Promise<PaymentMethod>;
    getCommunities(user: UserEntity): Promise<import("src/entities").CommunityUser[]>;
    getChallenges(user: UserEntity): Promise<import("src/entities").UserChallenge[]>;
    getSocialAccounts(user: UserEntity): Promise<SocialAccount[]>;
    updatePaymentMethod(id: number, userId: number, dto: UpdatePaymentMethodDto): Promise<PaymentMethod>;
    getInvoices(userId: number): Promise<Payment[]>;
    getShippingAddress(user: UserEntity): Promise<ShippingAddress[]>;
}
