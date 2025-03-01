import { Entity, Enum, ManyToOne, Property } from '@mikro-orm/core';
import { Base } from './base.entity';
import { User } from './user.entity';
import {
  NotificationType,
  Priority,
  NotificationStatus,
} from '../common/constants';

@Entity()
export class Notification extends Base {
  @Property()
  title!: string;

  @Property()
  description!: string;

  @Enum(() => NotificationType)
  type!: NotificationType;

  @Enum(() => Priority)
  priority?: Priority = Priority.LOW;

  @Enum(() => NotificationStatus)
  status?: NotificationStatus = NotificationStatus.UNREAD;

  @ManyToOne()
  user!: User;
}
