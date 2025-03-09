import { Injectable } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { HelperService } from 'src/common/services';
import { Activity } from 'src/entities';
import { MappedData } from 'src/common/dto';
import {
  GetActivityQueryDto,
  DeleteActivityQueryDto,
  GetActivityDto,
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

  async getActivity(id: number, userId: number): Promise<MappedData<Activity>> {
    const activity = await this.em.findOne(Activity, id, {});
    this.hs.verifyOwnership(
      Activity,
      userId,
      () => activity.user.id === userId,
    );
    return this.hs.mapData(activity);
  }

  async getActivities(
    userId: number,
    query: GetActivityQueryDto,
  ): Promise<MappedData<Activity[]>> {
    const { period, ...rest } = query;
    const options = period
      ? { filters: [period], fields: Object.keys(GetActivityDto) as never[] }
      : {};
    const activities = await this.em.find(Activity, { user: userId }, options);
    return this.hs.mapData(activities);
  }

  async deleteActivity(id: number, userId: number): Promise<void> {
    const activity = await this.em.findOne(Activity, id);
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
    const { period, ...rest } = query;
    await this.em.nativeDelete(
      Activity,
      { user: userId, ...rest },
      { filters: [period] },
    );
  }
}
