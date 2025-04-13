import { Expose } from 'class-transformer';
import { IsAlphanumeric, IsOptional, IsPositive } from 'class-validator';
import { SearchQueryDto } from 'src/common/dto';

export class PostQueryDto extends SearchQueryDto {
  @IsOptional()
  @IsAlphanumeric()
  @Expose({ name: 'author.username' })
  author: string;

  @IsOptional()
  @IsPositive()
  top: number;
}
