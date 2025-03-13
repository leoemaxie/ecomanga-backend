import { IsEnum } from 'class-validator';
import { ReactionType } from 'src/common/constants';

export class CreateReactionDto {
  @IsEnum(ReactionType)
  type!: ReactionType;
}
