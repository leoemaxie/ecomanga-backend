import { ActivityService } from './activity.service';
import { DeleteActivityQueryDto, GetActivityQueryDto } from './dto';
export declare class ActivityController {
    private readonly activityService;
    constructor(activityService: ActivityService);
    findAll(userId: number, query: GetActivityQueryDto): Promise<import("../entities").Activity[]>;
    findOne(userId: number, id: number): Promise<import("../entities").Activity>;
    remove(userId: number, id: number): Promise<void>;
    removeAll(userId: number, query: DeleteActivityQueryDto): Promise<void>;
}
