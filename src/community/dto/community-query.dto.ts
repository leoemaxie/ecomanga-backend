import { IsOptional, IsPositive, IsUUID } from 'class-validator';
import { BaseQueryDto } from 'src/common/dto';

export class CommunityQueryDto extends BaseQueryDto {
  @IsOptional()
  @IsPositive()
  id?: number;

  @IsOptional()
  @IsPositive()
  memberNumber?: number;

  @IsOptional()
  @IsUUID('4')
  userId?: string;

  @IsOptional()
  @IsPositive()
  top: number;
}
