import { EntityManager } from '@mikro-orm/postgresql';
import { HelperService } from 'src/common/services';
import { BillingAddress, Follower, ShippingAddress, User } from 'src/entities';
import { CreateAddressDto, UpdateAddressDto } from './dto';
export declare class ProfileService {
    private readonly em;
    private readonly hs;
    constructor(em: EntityManager, hs: HelperService);
    getProfile(user: User): Promise<{
        followerCount: number;
        followingCount: number;
        challengeCount: number;
        badgeCount: number;
    }>;
    getFollowers(user: User): Promise<import("@mikro-orm/postgresql").Loaded<Follower, "follower">[]>;
    getFollowing(user: User): Promise<import("@mikro-orm/postgresql").Loaded<Follower, "follower">[]>;
    follow(user: User, username: string): Promise<import("@mikro-orm/postgresql").Loaded<User, never, "*", never>>;
    unfollow(user: User, username: string): Promise<void>;
    getBadges(user: User): Promise<import("@mikro-orm/postgresql").Loaded<import("src/entities").UserBadge, never>[]>;
    getCommunities(user: User): Promise<import("@mikro-orm/postgresql").LoadedCollection<import("@mikro-orm/postgresql").Loaded<import("src/entities").CommunityUser, never>>>;
    getSocialAccounts(user: User): Promise<import("@mikro-orm/postgresql").LoadedCollection<import("@mikro-orm/postgresql").Loaded<import("src/entities").SocialAccount, never>>>;
    getBillingAddress(user: User): Promise<import("@mikro-orm/postgresql").Loaded<BillingAddress, never, "*", never>>;
    getShippingAddresses(user: User): Promise<import("@mikro-orm/postgresql").LoadedCollection<import("@mikro-orm/postgresql").Loaded<ShippingAddress, never>>>;
    updateBillingAddress(user: User, dto: CreateAddressDto): Promise<import("@mikro-orm/postgresql").Loaded<BillingAddress, never, "*", never>>;
    removeBillingAddress(user: User): Promise<void>;
    addShippingAddress(user: User, dto: CreateAddressDto): Promise<ShippingAddress>;
    updateShippingAddress(user: User, addressId: number, dto: UpdateAddressDto): Promise<import("@mikro-orm/postgresql").LoadedCollection<import("@mikro-orm/postgresql").Loaded<ShippingAddress, never>>>;
    removeShippingAddress(user: User, addressId: number): Promise<void>;
    getChallenges(user: User): Promise<import("@mikro-orm/postgresql").LoadedCollection<import("@mikro-orm/postgresql").Loaded<import("src/entities").UserChallenge, never>>>;
}
