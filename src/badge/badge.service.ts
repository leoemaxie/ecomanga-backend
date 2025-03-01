import { Injectable, NotFoundException } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { Badge, } from 'src/entities';
import { Roles } from 'src/common/decorators';
import { Role } from 'src/common/constants';
import { CreateBadgeDto, UpdateBadgeDto } from './dto';

@Injectable()
@Roles([Role.ADMIN])
export class BadgeService {
  constructor(
    private readonly em: EntityManager,
  ) {}

  async create(dto: CreateBadgeDto): Promise<Badge> {
    const badge = new Badge(dto);
    await this.em.persistAndFlush(badge);
    return badge;
  }

  async update(id: number, dto: UpdateBadgeDto): Promise<Badge> {
    const badge = await this.em.findOne(Badge, id);

    if (!badge) {
      throw new NotFoundException('Badge not found');
    }
    badge.assign(dto);
    await this.em.flush();
    return badge;
  }

  async remove(id: number): Promise<void> {
    await this.em.nativeDelete(Badge, id);
  }
}
