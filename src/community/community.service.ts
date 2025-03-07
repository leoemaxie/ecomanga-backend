import { Injectable } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { Request } from 'express';
import { Community, User } from 'src/entities';
import {
  CreateCommunityDto,
  GetCommunityDto,
  ListCommunityDto,
  CommunityQueryDto,
  UpdateCommunityDto,
} from './dto';
import { MappedData } from 'src/common/dto';
import { HelperService } from 'src/common/services';

@Injectable()
export class CommunityService {
  constructor(
    private readonly em: EntityManager,
    private readonly hs: HelperService,
  ) {}

  async create(
    dto: CreateCommunityDto,
    user: User,
  ): Promise<MappedData<Community>> {
    const community = new Community({ ...dto, creator: user });
    await this.em.persistAndFlush(community);
    return this.hs.mapData(community);
  }

  async update(
    id: number,
    userId: number,
    dto: UpdateCommunityDto,
  ): Promise<MappedData<Community>> {
    const community = await this.em.findOneOrFail(Community, {
      id,
      creator: userId,
    });
    community.assign(dto);
    await this.em.flush();
    return this.hs.mapData(community);
  }

  async findOne(id: number): Promise<MappedData<Community>> {
    const community = await this.em.findOneOrFail(Community, id);
    return this.hs.mapData(community);
  }

  async findAll(
    req: Request,
    query: CommunityQueryDto,
  ): Promise<MappedData<Community[]>> {
    const [communities, count] = await this.em.findAndCount(Community, {
      ...query,
    });
    return this.hs.paginate(
      communities,
      this.hs.computePagination(req, query, count),
    );
  }

  async remove(id: number, userId: number): Promise<MappedData<Community>> {
    const community = await this.em.findOneOrFail(Community, {
      id,
      creator: userId,
    });
    await this.em.removeAndFlush(community);
    return this.hs.mapData(community);
  }

  async removeAll(userId: number): Promise<void> {
    await this.em.nativeDelete(Community, { creator: userId });
  }

  async join(id: number, user: User): Promise<MappedData<Community>> {
    const community = await this.em.findOneOrFail(Community, { id });
    community.members.add(user);
    await this.em.flush();
    return this.hs.mapData(community);
  }

  async leave(id: number, user: User): Promise<MappedData<Community>> {
    const community = await this.em.findOneOrFail(Community, { id });
    community.members.remove(user);
    await this.em.flush();
    return this.hs.mapData(community);
  }

  async getMembers(id: number): Promise<MappedData<User[]>> {
    const community = await this.em.findOneOrFail(Community, { id });
    return this.hs.mapData(community.members.getItems());
  }

  async getMember(id: number, userId: number): Promise<MappedData<User>> {
    const community = await this.em.findOneOrFail(Community, { id });
    const member = community.members.getItems().find((m) => m.id === userId);
    return this.hs.mapData(member);
  }

  async getCommunities(userId: number): Promise<MappedData<Community[]>> {
    const communities = await this.em.find(Community, { creator: userId });
    return this.hs.mapData(communities);
  }
}
