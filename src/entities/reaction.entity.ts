import { Entity, Enum, Property } from '@mikro-orm/core';
import { Base } from './base.entity';
import { ReactionType } from '../common/constants';

@Entity()
export class Reaction extends Base {
  @Property()
  userId!: number;

  @Property()
  targetId!: number | string;

  @Enum(() => ReactionType)
  type!: ReactionType;

  constructor(userId: number, targetId: number | string, type: ReactionType) {
    super();
    this.userId = userId;
    this.targetId = targetId;
    this.type = type;
  }
}
