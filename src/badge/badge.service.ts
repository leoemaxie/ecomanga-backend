import { Injectable, NotFoundException } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { Request } from 'express';
import { Badge, User } from 'src/entities';
import { BadgeQueryDto, CreateBadgeDto, UpdateBadgeDto } from './dto';
import { MappedData } from 'src/common/dto';
import { HelperService } from 'src/common/services';

@Injectable()
export class BadgeService {
  constructor(
    private readonly em: EntityManager,
    private readonly hs: HelperService,
  ) {}

  async create(dto: CreateBadgeDto, user: User): Promise<MappedData<Badge>> {
    const badge = new Badge({ ...dto, issuer: user });
    await this.em.persistAndFlush(badge);
    return this.hs.mapData(badge);
  }

  async update(
    id: number,
    userId: number,
    dto: UpdateBadgeDto,
  ): Promise<MappedData<Badge>> {
    const badge = await this.em.findOneOrFail(Badge, { id, issuer: userId });

    if (!badge) {
      throw new NotFoundException('Badge not found');
    }
    badge.assign(dto);
    await this.em.flush();
    return this.hs.mapData(badge);
  }

  async findOne(id: number, userId: number): Promise<MappedData<Badge>> {
    const badge = await this.em.findOneOrFail(Badge, { id, issuer: userId });
    return this.hs.mapData(badge);
  }

  async findAll(
    req: Request,
    userId: number,
    query: BadgeQueryDto,
  ): Promise<MappedData<Badge[]>> {
    const [badges, count] = await this.em.findAndCount(Badge, {
      ...query,
      issuer: userId,
    });
    return this.hs.paginate(
      badges,
      this.hs.computePagination(req, query, count),
    );
  }

  async remove(id: number, userId: number): Promise<void> {
    await this.em.nativeDelete(Badge, { id, issuer: userId });
  }

  async removeAll(userId: number): Promise<void> {
    await this.em.nativeDelete(Badge, { issuer: userId });
  }
}
