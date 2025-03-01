import { PartialType } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsPositive } from 'class-validator';
import { CreateReactionDto } from './create-reaction.dto';

export class UpdateReactionDto extends PartialType(CreateReactionDto) {
  @IsInt()
  @IsPositive()
  @IsNotEmpty()
  id!: number;
}
