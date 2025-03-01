import { Entity, Enum, ManyToMany } from '@mikro-orm/core';
import { Base } from './base.entity';
import { CommunityRole } from '../common/constants';
import { Community, User } from '.';

@Entity()
export class CommunityUser extends Base {
  @Enum(() => CommunityRole)
  role?: CommunityRole = CommunityRole.MEMBER;

  @ManyToMany()
  user!: User;

  community!: Community;
}
