export class GetCommentDto {
  id: number;
  userId: number;
  postId: number;
  comment: string;
  createdAt: Date;
  updatedAt: Date;
}
