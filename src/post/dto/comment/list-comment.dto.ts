import { ReactionType } from 'src/common/constants';

export class ListCommentDto {
  postId: string;
  reactionType: ReactionType;
}
