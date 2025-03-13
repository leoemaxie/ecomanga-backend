import { ReactionType } from 'src/common/constants';

export class ListCommentDto {
  targetId: string;
  parentId: string;
  reactionType: ReactionType;
  user: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}
