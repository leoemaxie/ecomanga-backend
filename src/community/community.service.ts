import { Injectable, NotFoundException } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { Community, User } from 'src/entities';
import {
  CreateCommunityDto,
  GetCommunityDto,
  ListCommunityDto,
  CommunityQueryDto,
  UpdateCommunityDto,
} from './dto';
import { HelperService } from 'src/common/services';

@Injectable()
export class CommunityService {
  constructor(
    private readonly em: EntityManager,
    private readonly hs: HelperService,
  ) {}

  async create(dto: CreateCommunityDto, user: User): Promise<Community> {
    const community = new Community({ ...dto, creator: user });
    await this.em.persistAndFlush(community);
    return community;
  }

  async update(
    id: number,
    userId: number,
    dto: UpdateCommunityDto,
  ): Promise<Community> {
    const community = await this.em.findOneOrFail(Community, {
      id,
      creator: userId,
    });
    community.assign(dto);
    await this.em.flush();
    return community;
  }

  async findOne(id: number): Promise<Community> {
    const community = await this.em.findOne(Community, id);
    if (!community) throw new NotFoundException('Community not found');
    return community;
  }

  async findAll(query: CommunityQueryDto): Promise<Community[]> {
    const communities = await this.em.find(Community, {
      ...query,
    });
    return communities;
  }

  async remove(id: number, userId: number): Promise<void> {
    await this.em.nativeDelete(Community, {
      id,
      creator: userId,
    });
  }

  async removeAll(userId: number): Promise<void> {
    await this.em.nativeDelete(Community, { creator: userId });
  }

  async join(id: number, user: User): Promise<Community> {
    const community = await this.em.findOne(Community, { id });
    if (!community) throw new NotFoundException('Community not found');
    community.members.add(user);
    await this.em.flush();
    return community;
  }

  async leave(id: number, user: User): Promise<Community> {
    const community = await this.em.findOne(Community, { id });
    if (!community) throw new NotFoundException('Community not found');
    community.members.remove(user);
    await this.em.flush();
    return community;
  }

  async getMembers(id: number): Promise<User[]> {
    const community = await this.em.findOne(Community, { id });
    if (!community) throw new NotFoundException('Community not found');
    return community.members.getItems();
  }

  async getMember(id: number, userId: number): Promise<User> {
    const community = await this.em.findOneOrFail(Community, { id });
    const member = community.members.getItems().find((m) => m.id === userId);
    return member;
  }

  async getCommunities(userId: number): Promise<Community[]> {
    const communities = await this.em.find(Community, { creator: userId });
    return communities;
  }
}
