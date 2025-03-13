import { ApiProperty } from '@nestjs/swagger';

export class GetPostDto {
  @ApiProperty({ type: Number })
  id: number | bigint;

  title: string;
  description: string;
  slug: string;
  image: string;

  @ApiProperty({
    description: 'Author of the post. This is the username of the author',
  })
  author: string;

  content: string;
  updatedAt: Date;
  createdAt: Date;
}
