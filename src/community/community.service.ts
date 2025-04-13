import { Injectable, NotFoundException } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { Community, User } from 'src/entities';
import {
  CreateCommunityDto,
  CommunityQueryDto,
  UpdateCommunityDto,
} from './dto';
import { FileService } from 'src/common/services';

@Injectable()
export class CommunityService {
  constructor(
    private readonly em: EntityManager,
    private readonly fs: FileService,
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
    const community = await this.em.findOneOrFail(Community, id);
    return community;
  }

  async findAll(query: CommunityQueryDto): Promise<Community[]> {
    const communities = await this.em.find(Community, {});
    return communities;
  }

  async updateImage(id: number, userId: number, image: Express.Multer.File) {
    const community = await this.em.findOneOrFail(Community, {
      id,
      creator: userId,
    });
    return this.fs.upload(community, id, 'image', image);
  }

  async removeImage(id: number, userId: number) {
    const community = await this.em.findOneOrFail(Community, {
      id,
      creator: userId,
    });
    return this.fs.remove(community, community.image, 'image');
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
    const community = await this.em.findOneOrFail(Community, { id });
    community.members.add(user);
    await this.em.flush();
    return community;
  }

  async leave(id: number, user: User): Promise<void> {
    const community = await this.em.findOne(Community, { id });
    community.members.remove(user);
    await this.em.flush();
  }

  async getMembers(id: number): Promise<User[]> {
    const community = await this.em.findOneOrFail(Community, { id });
    return community.members.loadItems();
  }

  async getMember(id: number, userId: number): Promise<User> {
    const community = await this.em.findOneOrFail(Community, { id });
    const member = await community.members.loadItems({ where: { id: userId }});

    if (!member) {
      throw new NotFoundException('Member not found');
    }
    return member[0];
  }

  async getCommunities(userId: number): Promise<Community[]> {
    const communities = await this.em.find(Community, { creator: userId });
    return communities;
  }
}
