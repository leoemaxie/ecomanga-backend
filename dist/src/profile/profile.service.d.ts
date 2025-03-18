import { EntityManager } from '@mikro-orm/postgresql';
import { HelperService } from 'src/common/services';
import { UserService } from 'src/user/user.service';
import { Badge, BillingAddress, Follower, ShippingAddress, User, UserBadge } from 'src/entities';
import { CreateAddressDto, UpdateAddressDto } from './dto';
export declare class ProfileService {
    private readonly em;
    private readonly hs;
    private readonly userService;
    constructor(em: EntityManager, hs: HelperService, userService: UserService);
    getProfile(user: User): Promise<{
        followerCount: number;
        followingCount: number;
        challengeCount: number;
        badgeCount: number;
    }>;
    getFollowers(user: User): Promise<import("@mikro-orm/postgresql").Loaded<Follower, never>[]>;
    getFollowing(user: User): Promise<import("@mikro-orm/postgresql").Loaded<Follower, never>[]>;
    follow(user: User, username: string): Promise<import("@mikro-orm/postgresql").Loaded<User, never, "*", never>>;
    unfollow(user: User, username: string): Promise<void>;
    getBadges(user: User): Promise<import("@mikro-orm/postgresql").Loaded<UserBadge, never>[]>;
    addBadge(user: User, badgeId: number): Promise<import("@mikro-orm/postgresql").Loaded<Badge, never, "*", never>>;
    getCommunities(user: User): Promise<import("@mikro-orm/postgresql").LoadedCollection<import("@mikro-orm/postgresql").Loaded<import("src/entities").CommunityUser, never>>>;
    getSocialAccounts(user: User): Promise<import("@mikro-orm/postgresql").LoadedCollection<import("@mikro-orm/postgresql").Loaded<import("src/entities").SocialAccount, never>>>;
    getBillingAddress(user: User): Promise<import("@mikro-orm/postgresql").Loaded<BillingAddress, never, "*", never>>;
    S: any;
    getShippingAddresses(user: User): Promise<import("@mikro-orm/postgresql").LoadedCollection<import("@mikro-orm/postgresql").Loaded<ShippingAddress, never>>>;
    updateBillingAddress(user: User, dto: CreateAddressDto): Promise<import("@mikro-orm/postgresql").Loaded<BillingAddress, never, "*", never>>;
    removeBillingAddress(user: User): Promise<void>;
    addShippingAddress(user: User, dto: CreateAddressDto): Promise<ShippingAddress>;
    updateShippingAddress(user: User, addressId: number, dto: UpdateAddressDto): Promise<import("@mikro-orm/postgresql").LoadedCollection<import("@mikro-orm/postgresql").Loaded<ShippingAddress, never>>>;
    removeShippingAddress(user: User, addressId: number): Promise<import("@mikro-orm/postgresql").LoadedCollection<import("@mikro-orm/postgresql").Loaded<ShippingAddress, never>>>;
    getChallenges(user: User): Promise<import("@mikro-orm/postgresql").LoadedCollection<import("@mikro-orm/postgresql").Loaded<import("src/entities").UserChallenge, never>>>;
}
