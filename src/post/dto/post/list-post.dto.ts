import { OmitType } from '@nestjs/swagger';
import { GetPostDto } from './get-post.dto';

export class ListPostDto extends OmitType(GetPostDto, ['content'] as const) {}
