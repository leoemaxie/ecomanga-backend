import { EntityManager } from '@mikro-orm/postgresql';
import { HelperService } from 'src/common/services';
import { Activity } from 'src/entities';
import { GetActivityQueryDto, DeleteActivityQueryDto } from './dto';
import { UserLoggedInEvent } from 'src/common/events';
export declare class ActivityService {
    private readonly em;
    private readonly hs;
    constructor(em: EntityManager, hs: HelperService);
    createActivity(payload: UserLoggedInEvent): Promise<void>;
    getActivity(id: number, userId: number): Promise<Activity>;
    getActivities(userId: number, query: GetActivityQueryDto): Promise<import("@mikro-orm/postgresql").Loaded<Activity, never, import("@mikro-orm/postgresql").PopulatePath.ALL, never>[]>;
    deleteActivity(id: number, userId: number): Promise<void>;
    deleteActivities(userId: number, query: DeleteActivityQueryDto): Promise<void>;
}
