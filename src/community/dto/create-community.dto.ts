import { IsEnum, IsString } from 'class-validator';
import { CommunityType } from 'src/common/constants';

export class CreateCommunityDto {
  @IsString()
  name: string;

  @IsString()
  description: string;

  @IsEnum(CommunityType)
  type: CommunityType;
}
