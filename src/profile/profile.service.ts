import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { EntityManager, Transactional } from '@mikro-orm/postgresql';
import { HelperService } from 'src/common/services';
import { UserService } from 'src/user/user.service';
import {
  Badge,
  BillingAddress,
  Follower,
  ShippingAddress,
  User,
  UserBadge,
} from 'src/entities';
import { GetUserDto } from 'src/user/dto';
import { CreateAddressDto, GetProfileDto, UpdateAddressDto } from './dto';

@Injectable()
export class ProfileService {
  constructor(
    private readonly em: EntityManager,
    private readonly hs: HelperService,
    private readonly userService: UserService,
  ) {}

  async getProfile(user: User) {
    const fields = this.hs.getFieldsFromDto(User, GetProfileDto);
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

  async getFollowers(user: User) {
    const fields = this.hs.getFieldsFromDto(User, GetUserDto);
    return user.followers.loadItems({ fields });
  }

  async getFollowing(user: User) {
    return user.following.loadItems();
  }

  async follow(user: User, username: string) {
    const fields = this.hs.getFieldsFromDto(User, GetUserDto);
    const userToFollow = await this.em.findOneOrFail(
      User,
      { username },
      { fields },
    );

    if (userToFollow.id === user.id) {
      throw new BadRequestException('Cannot follow self');
    }
    if (
      await user.following.loadCount({
        where: { follower: { username } },
        refresh: true,
      })
    ) {
      throw new BadRequestException('Already following');
    }
    user.following.add(new Follower(userToFollow));
    userToFollow.followers.add(new Follower(user));
    await this.em.flush();
    return userToFollow;
  }

  async unfollow(user: User, username: string): Promise<void> {
    const follower = await user.following.load({
      where: { follower: { username } },
    });
    if (!follower) {
      throw new BadRequestException('User is not following');
    }
    follower[0].follower.followers.remove(follower[0]);
    user.following.remove(follower[0]);
    await this.em.flush();
  }

  async getBadges(user: User) {
    return user.badges.loadItems({ populate: false });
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
    return user.communities.load({ populate: false });
  }

  async getSocialAccounts(user: User) {
    return user.socialAccounts.load({ populate: false });
  }

  async getBillingAddress(user: User) {
    return this.em.findOne(BillingAddress, { user: user.id });
  }
  S;

  async getShippingAddresses(user: User) {
    return user.shippingAddresses.load();
  }

  async updateBillingAddress(user: User, dto: CreateAddressDto) {
    let billingAddress = await this.em.findOne(BillingAddress, {
      user: user.id,
    });
    if (!billingAddress) {
      billingAddress = new BillingAddress(dto, user);
      user.billingAddress = billingAddress;
    } else {
      this.em.assign(billingAddress.address, dto);
    }
    user.billingAddress = billingAddress;
    await this.em.flush();
    return billingAddress;
  }

  async removeBillingAddress(user: User) {
    user.billingAddress = null;
    await this.em.flush();
  }

  async addShippingAddress(user: User, dto: CreateAddressDto) {
    const address = new ShippingAddress(dto, user);
    user.shippingAddresses.add(address);
    await this.em.flush();
    return address;
  }

  async updateShippingAddress(
    user: User,
    addressId: number,
    dto: UpdateAddressDto,
  ) {
    const address = await user.shippingAddresses.load({
      where: { id: addressId },
    });
    if (!address) {
      throw new NotFoundException('Address not found');
    }
    this.em.assign(address[0].address, dto);
    await this.em.flush();
    return user.shippingAddresses.load({ where: { id: addressId } });
  }

  async removeShippingAddress(user: User, addressId: number) {
    const address = await user.shippingAddresses.load({
      where: { id: addressId },
    });
    if (!address) {
      throw new NotFoundException('Address not found');
    }

    user.shippingAddresses.remove(address);
    await this.em.flush();
    return address;
  }

  async getChallenges(user: User) {
    return user.challenges.load({ populate: false });
  }
}
