import { EntityManager } from '@mikro-orm/postgresql';
import { HelperService } from 'src/common/services';
import { UserService } from 'src/user/user.service';
import { Badge, Follower, User, UserBadge } from 'src/entities';
export declare class ProfileService {
    private readonly em;
    private readonly hs;
    private readonly userService;
    constructor(em: EntityManager, hs: HelperService, userService: UserService);
    getFollowers(user: User): Promise<Follower[]>;
    getFollowing(user: User): Promise<Follower[]>;
    follow(user: User, username: string): Promise<Follower>;
    unfollow(user: User, username: string): Promise<void>;
    getBadges(user: User): Promise<import("@mikro-orm/postgresql").LoadedCollection<import("@mikro-orm/postgresql").Loaded<UserBadge, never>>>;
    addBadge(user: User, badgeId: number): Promise<import("@mikro-orm/postgresql").Loaded<Badge, never, "*", never>>;
    getCommunities(user: User): Promise<import("@mikro-orm/postgresql").LoadedCollection<import("@mikro-orm/postgresql").Loaded<import("src/entities").CommunityUser, never>>>;
    getSocialAccounts(user: User): Promise<import("src/entities").SocialAccount[]>;
    getBillingAddress(user: User): Promise<import("src/entities").BillingAddress>;
    getShippingAddresses(user: User): Promise<import("src/entities").ShippingAddress[]>;
    updateBillingAddress(user: User, data: any): Promise<import("src/entities").BillingAddress>;
    addShippingAddress(user: User, data: any): Promise<any>;
    getChallenges(user: User): Promise<import("src/entities").UserChallenge[]>;
}
