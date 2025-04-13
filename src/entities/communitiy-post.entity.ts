import { Entity, ManyToOne } from '@mikro-orm/core';
import { Post } from './post.entity';
import { User } from './user.entity';
import { Community } from './community.entity';

@Entity()
export class CommunityPost extends Post {
  @ManyToOne({
    serializer: (e: Community) => {
      return {
        name: e.name,
        description: e.description,
        image: e.image,
      };
    },
  })
  community!: Community;

  constructor(title: string, content: string, user: User, community: Community) {
    super(title, content, user);
    this.community = community;
  }
}
