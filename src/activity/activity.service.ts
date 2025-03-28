import { Injectable } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { HelperService } from 'src/common/services';
import { Activity } from 'src/entities';
import {
  GetActivityQueryDto,
  DeleteActivityQueryDto,
  GetActivityDto,
  ListActivityDto,
} from './dto';
import { OnEvent } from '@nestjs/event-emitter';
import { Account } from 'src/common/constants';
import { UserLoggedInEvent } from 'src/common/events';

@Injectable()
export class ActivityService {
  constructor(
    private readonly em: EntityManager,
    private readonly hs: HelperService,
  ) {}

  @OnEvent(Account.LOGGEDIN)
  async createActivity(payload: UserLoggedInEvent) {
    const activity = new Activity(payload);
    await this.em.persistAndFlush(activity);
  }

  async getActivity(id: number, userId: number): Promise<Activity> {
    const fields = this.hs.getFieldsFromDto(Activity, GetActivityDto);
    return this.em.findOne(
      Activity,
      { id, user: userId },
      { fields, populate: false },
    );
  }

  async getActivities(userId: number, query: GetActivityQueryDto) {
    const fields = this.hs.getFieldsFromDto(Activity, ListActivityDto);
    const baseQuery = this.hs.buildQuery(query, fields);
    const range = this.hs.buildRangeQuery(query);
    return this.em.find(
      Activity,
      { user: userId, ...this.hs.sanitizeQuery(query), ...range },
      { ...baseQuery },
    );
  }

  async deleteActivity(id: number, userId: number): Promise<void> {
    const activity = await this.em.findOneOrFail(Activity, id);
    this.hs.verifyOwnership(
      Activity,
      userId,
      () => activity.user.id === userId,
    );
    await this.em.removeAndFlush(activity);
  }

  async deleteActivities(
    userId: number,
    query: DeleteActivityQueryDto,
  ): Promise<void> {
    const { priority } = query;
    const filter = priority ? { priority } : {};
    const range = this.hs.buildRangeQuery(query);
    await this.em.nativeDelete(Activity, {
      user: userId,
      ...filter,
      ...range,
    });
  }
}
