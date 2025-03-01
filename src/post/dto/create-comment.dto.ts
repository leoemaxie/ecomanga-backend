import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateCommentDto {
  /*
   * The ID of the parent comment.
   * If this is a top-level comment, this field should be null.
   */
  @IsString()
  @IsOptional()
  parentId?: string;

  @IsString()
  @IsNotEmpty()
  content!: string;
}
