import { Priority } from 'src/common/constants';

export class ListActivityDto {
  id: string;
  name: string;
  description: string;
  priority: Priority;
  createdAt: Date;
  updatedAt: Date;
}
