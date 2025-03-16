import { Injectable, NotFoundException } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { Badge, User } from 'src/entities';
import { BadgeQueryDto, CreateBadgeDto, UpdateBadgeDto } from './dto';
import { HelperService } from 'src/common/services';

@Injectable()
export class BadgeService {
  constructor(
    private readonly em: EntityManager,
    private readonly hs: HelperService,
  ) {}

  async create(dto: CreateBadgeDto, user: User): Promise<Badge> {
    const badge = new Badge({ ...dto, issuer: user });
    await this.em.persistAndFlush(badge);
    return badge;
  }

  async update(
    id: number,
    userId: number,
    dto: UpdateBadgeDto,
  ): Promise<Badge> {
    const badge = await this.em.findOneOrFail(Badge, { id, issuer: userId });

    if (!badge) {
      throw new NotFoundException('Badge not found');
    }
    badge.assign(dto);
    await this.em.flush();
    return badge;
  }

  async findOne(id: number, userId: number): Promise<Badge> {
    const badge = await this.em.findOneOrFail(Badge, { id, issuer: userId });
    return badge;
  }

  async findAll(userId: number, query: BadgeQueryDto): Promise<Badge[]> {
    const badges = await this.em.find(Badge, {
      ...query,
      issuer: userId,
    });
    return badges;
  }

  async findAssignable(query: BadgeQueryDto): Promise<Badge[]> {
    return this.em.find(Badge, {});
  }

  async remove(id: number, userId: number): Promise<void> {
    await this.em.nativeDelete(Badge, { id, issuer: userId });
  }

  async removeAll(userId: number): Promise<void> {
    await this.em.nativeDelete(Badge, { issuer: userId });
  }
}
