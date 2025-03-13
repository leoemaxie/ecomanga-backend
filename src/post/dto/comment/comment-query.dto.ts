import { BaseQueryDto } from 'src/common/dto';

export class CommentQueryDto extends BaseQueryDto {
  postId: string;
}
