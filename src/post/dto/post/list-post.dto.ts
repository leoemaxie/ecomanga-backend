import { ApiProperty} from '@nestjs/swagger';

export class ListPostDto {
    @ApiProperty({ type: Number })
    id: number | bigint;
    title: string;
    slug: string;
    description: string;
    image: string;
    author: string;
    createdAt: Date;
    updatedAt: Date;
}
