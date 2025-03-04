import { Gender, Role } from 'src/common/constants';

export class ListUserDto {
  username: string;
  firstName: string;
  lastName: string;
  role: Role;
  gender: Gender;
}
