import {
  Entity,
  Property,
  ManyToMany,
  Collection,
  Enum,
  ManyToOne,
} from '@mikro-orm/core';
import { Base } from './base.entity';
import { User } from './user.entity';
import { CommunityType } from '../common/constants';

@Entity()
export class Community extends Base {
  @Property()
  name: string; // name of the community

  @Property()
  description: string;

  @Property()
  image?: string;

  @Enum()
  type: CommunityType;

  @Property()
  rating?: number;

  @ManyToOne({
    deleteRule: 'set null',
    serializer: (creator: User) => creator.username,
  })
  creator!: User;

  @ManyToMany()
  members = new Collection<User>(this);

  constructor(partial: Partial<Community>) {
    super();
    Object.assign(this, partial);
  }
}
