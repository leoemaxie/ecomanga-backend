import { IsOptional, IsPositive } from 'class-validator';
import { BaseQueryDto } from 'src/common/dto';

export class CommunityQueryDto extends BaseQueryDto {
  @IsOptional()
  @IsPositive()
  id?: number;

  @IsOptional()
  @IsPositive()
  memberNumber?: number;
}
