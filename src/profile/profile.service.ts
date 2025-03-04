import { Injectable, NotFoundException } from '@nestjs/common';
import { EntityManager, Transactional } from '@mikro-orm/postgresql';
import { HelperService } from 'src/common/services';
import { UserService } from 'src/user/user.service';
import { Badge, Follower, User, UserBadge } from 'src/entities';
import { PostService } from 'src/post/post.service';

@Injectable()
export class ProfileService {
  constructor(
    private readonly em: EntityManager,
    private readonly hs: HelperService,
    private readonly postService: PostService,
    private readonly userService: UserService,
  ) {}

  async getFollowers(user: User) {
    return user.followers.getItems();
  }

  async getFollowing(user: User) {
    return user.following.getItems();
  }

  async follow(user: User, userId: string) {
    const userToFollow = await this.userService.findById(userId);
    const newFollower = new Follower(user, userToFollow);
    user.following.add(newFollower);
    await this.em.flush();
    return newFollower;
  }

  async getBadges(user: User) {
    return user.badges.getItems();
  }

  @Transactional()
  async addBadge(user: User, badgeId: number) {
    const badge = await this.em.findOne(Badge, badgeId);

    if (!Badge) {
      throw new NotFoundException('Badge not found');
    }

    const userBadge = new UserBadge(user, badge);
    user.badges.add(userBadge);
    await this.em.flush();
    return badge;
  }

  async getCommunities(user: User) {
    return user.communities.getItems();
  }

  async getSocialAccounts(user: User) {
    return user.socialAccounts.getItems();
  }

  async getBillingAddress(user: User) {
    return user.billingAddress;
  }

  async getShippingAddresses(user: User) {
    return user.shippingAddresses.getItems();
  }

  async updateBillingAddress(user: User, data: any) {
    user.billingAddress = data;
    await this.em.flush();
    return user.billingAddress;
  }

  async addShippingAddress(user: User, data: any) {
    user.shippingAddresses.add(data);
    await this.em.flush();
    return data;
  }

  async getJoinedCommunities(user: User) {
    return user.communities.getItems();
  }
}
