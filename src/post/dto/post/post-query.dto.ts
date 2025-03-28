import { Expose } from 'class-transformer';
import { IsAlphanumeric, IsOptional } from 'class-validator';
import { SearchQueryDto } from 'src/common/dto';

export class PostQueryDto extends SearchQueryDto {
  @IsOptional()
  @IsAlphanumeric()
  @Expose({ name: 'author.username' })
  author: string;
}
