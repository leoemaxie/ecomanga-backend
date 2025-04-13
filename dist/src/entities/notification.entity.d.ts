import { Base } from './base.entity';
import { User } from './user.entity';
import { NotificationType, Priority, NotificationStatus } from '../common/constants';
export declare class Notification extends Base {
    title: string;
    description: string;
    type: NotificationType;
    priority?: Priority;
    status?: NotificationStatus;
    user: User;
}
