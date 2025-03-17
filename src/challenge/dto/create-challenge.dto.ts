import { IsPositive, IsString } from 'class-validator';

export class CreateChallengeDto {
  @IsString()
  name: string;

  @IsString()
  description: string;

  @IsPositive()
  points: number;
}
