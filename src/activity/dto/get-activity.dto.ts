import { Priority } from 'src/common/constants';

export class GetActivityDto {
  id: number;
  name: string;
  description: string;
  priority: Priority;
  createdAt: Date;
  updatedAt: Date;
}
