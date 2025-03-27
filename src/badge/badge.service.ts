import { Injectable, NotFoundException } from '@nestjs/common';
import { assign, EntityManager } from '@mikro-orm/postgresql';
import { Badge, User, UserBadge } from 'src/entities';
import { BadgeQueryDto, CreateBadgeDto, UpdateBadgeDto } from './dto';
import { FileService, HelperService } from 'src/common/services';

@Injectable()
export class BadgeService {
  constructor(
    private readonly em: EntityManager,
    private readonly fs: FileService,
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
    badge.assign(dto);
    await this.em.flush();
    return badge;
  }

  async findOne(id: number, userId: number): Promise<Badge> {
    const badge = await this.em.findOneOrFail(Badge, { id, issuer: userId });
    return badge;
  }

  async updateIcon(id: number, userId: number, file: Express.Multer.File) {
    const badge = await this.em.findOneOrFail(Badge, { id, issuer: userId });
    return this.fs.upload(badge, id, 'icon', file);
  }

  async removeIcon(id: number, userId: number) {
    const badge = await this.em.findOneOrFail(Badge, { id, issuer: userId });
    return this.fs.remove(badge, badge.icon, 'icon');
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

  async assign(id: number, userId: number, assigneeId: number): Promise<void> {
    const badge = await this.em.findOneOrFail(Badge, { id, issuer: userId });
    const assignee = await this.em.findOneOrFail(User, assigneeId);
    const newUserBadge = new UserBadge(assignee, badge);
    await this.em.persistAndFlush(newUserBadge);
  }

  async unassign(
    id: number,
    userId: number,
    assigneeId: number,
  ): Promise<void> {
    const badge = await this.em.findOneOrFail(Badge, { id, issuer: userId });
    const assignee = await this.em.findOneOrFail(User, assigneeId);
    const userBadge = await this.em.findOneOrFail(UserBadge, {
      badge,
      user: assignee,
    });
    await this.em.removeAndFlush(userBadge);
  }

  async remove(id: number, userId: number): Promise<void> {
    await this.em.nativeDelete(Badge, { id, issuer: userId });
  }

  async removeAll(userId: number): Promise<void> {
    await this.em.nativeDelete(Badge, { issuer: userId });
  }
}
