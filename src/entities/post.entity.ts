import { Entity, OneToOne, Property } from '@mikro-orm/core';
import { Base } from './base.entity';
import { User } from './user.entity';

@Entity()
export class Post extends Base {
  @Property()
  title!: string;

  @Property()
  content!: string;

  @Property()
  userId!: string;

  @OneToOne({ entity: () => User, mapToPk: true, fieldName: 'userId' })
  user!: User;
}
