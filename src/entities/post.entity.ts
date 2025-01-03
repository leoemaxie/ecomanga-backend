import { Entity, ManyToOne, Property } from '@mikro-orm/core';
import { Base } from './base.entity';
import { User } from './user.entity';

@Entity()
export class Post extends Base {
  @Property({ unique: true })
  slug?: string;

  @Property({ index: true })
  title!: string;

  @Property({ length: 1000 })
  description?: string;

  @Property({ type: 'text', lazy: true })
  content!: string;

  @Property({ nullable: true })
  image?: string;

  @ManyToOne()
  author!: User;

  constructor(title: string, content: string, user: User) {
    super();
    this.title = title;
    this.content = content;
    this.author = user;
    this.description = this.content.slice(0, 995) + '...';
    this.slug = convertToSlug(title);
  }
}

function convertToSlug(text: string) {
  return text
    .toLowerCase()
    .replace(/ /g, '-')
    .replace(/[^\w-]+/g, '');
}
