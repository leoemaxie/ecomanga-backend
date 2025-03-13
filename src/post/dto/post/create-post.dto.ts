import { IsString } from 'class-validator';

export class CreatePostDto {
  /**
   * The title of the post
   */
  @IsString()
  title: string;

  /**
   * The content of the post
   */
  @IsString()
  content: string;
}
