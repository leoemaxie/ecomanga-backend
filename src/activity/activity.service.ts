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

@Injectable()
export class ActivityService {
  constructor(
    private readonly em: EntityManager,
    private readonly hs: HelperService,
  ) {}

  async getActivity(id: number, userId: number): Promise<MappedData<Activity>> {
    const activity = await this.em.findOne(Activity, id, {
      fields: Object.keys(GetActivityDto) as never[],
    });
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
    const activities = await this.em.find(
      Activity,
      { user: userId, ...rest },
      options,
    );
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
