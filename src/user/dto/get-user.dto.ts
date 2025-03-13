import { Gender, Role } from 'src/common/constants';

export class GetUserDto {
  username: string;
  firstName: string;
  lastName: string;
  picture: string;
  role: Role;
  gender: Gender;
  joinedAt: Date;
}
