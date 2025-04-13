import {
  AfterCreate,
  AfterUpdate,
  Collection,
  Entity,
  ManyToOne,
  OneToMany,
  Property,
} from '@mikro-orm/core';
import { Base } from './base.entity';
import { User } from './user.entity';
import { Comment } from './comment.entity';
import { Reaction } from './reaction.entity';

@Entity()
export class Post extends Base {
  @Property({ unique: true })
  slug?: string;

  @Property({ index: true })
  title: string;

  @Property({ length: 1000 })
  description?: string;

  @Property({ type: 'text', lazy: true })
  content: string;

  @Property()
  image?: string;

  @ManyToOne({ deleteRule: 'cascade', serializer: (e: User) => {
    return {
      username: e.username,
      firstName: e.firstName,
      lastName: e.lastName,
      picture: e.picture,
    };
  } })
  author!: User;

  @AfterCreate()
  @AfterUpdate()
  async persistSlug() {
    this.slug = convertToSlug(this.title) + '-' + this.id;
  }

  // @OneToMany(() => Reaction, (reaction) => reaction.targetId)
  // reactions = new Collection<Reaction>(this);

  // @OneToMany(() => Comment, (comment) => comment.targetId)
  // comments = new Collection<Comment>(this);

  constructor(title: string, content: string, user: User) {
    super();
    this.title = title;
    this.content = content;
    this.author = user;
    this.description = this.content.slice(0, 995) + '...';
  }
}

function convertToSlug(text: string) {
  return text
    .toLowerCase()
    .replace(/ /g, '-')
    .replace(/[^\w-]+/g, '')
}
