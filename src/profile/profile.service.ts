import { BadRequestException, Injectable } from '@nestjs/common';
import { EntityManager, Transactional } from '@mikro-orm/postgresql';
import { HelperService } from 'src/common/services';
import { UserService } from 'src/user/user.service';
import { Badge, Follower, User, UserBadge } from 'src/entities';
import { GetUserDto } from 'src/user/dto';

@Injectable()
export class ProfileService {
  constructor(
    private readonly em: EntityManager,
    private readonly hs: HelperService,
    private readonly userService: UserService,
  ) {}

  async getFollowers(user: User) {
    return user.followers.getItems();
  }

  async getFollowing(user: User) {
    return user.following.getItems();
  }

  async follow(user: User, username: string) {
    const fields = this.hs.getFieldsFromDto(User, GetUserDto);
    const userToFollow = await this.em.findOneOrFail(
      User,
      { username },
      {
        fields,
      },
    );
    if (userToFollow.id === user.id) {
      throw new BadRequestException('Cannot follow self');
    }
    if (
      user.following.isInitialized() &&
      user.following.getItems().some((f) => f.follower.id === userToFollow.id)
    ) {
      throw new BadRequestException('Already following');
    }
    const newFollower = new Follower(userToFollow);
    user.following.add(newFollower);
    await this.em.flush();
    return newFollower;
  }

  async unfollow(user: User, username: string) {
    const follower = user.following.init({
      where: {
        follower: { username },
      },
    });
    if (!follower) {
      throw new BadRequestException('User is not following');
    }
    await this.em.removeAndFlush(follower);
  }

  async getBadges(user: User) {
    return user.badges.init({ populate: false });
  }

  @Transactional()
  async addBadge(user: User, badgeId: number) {
    const badge = await this.em.findOneOrFail(Badge, badgeId);
    const userBadge = new UserBadge(user, badge);
    user.badges.add(userBadge);
    await this.em.flush();
    return badge;
  }

  async getCommunities(user: User) {
    return user.communities.init({ populate: false });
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

  async getChallenges(user: User) {
    return user.challenges.getItems();
  }
}
