import { CreateBadgeDto } from './create-badge.dto';

export class GetBadgeDto extends CreateBadgeDto {
  id: number;
  icon: string;
  issuerId: number;
}
