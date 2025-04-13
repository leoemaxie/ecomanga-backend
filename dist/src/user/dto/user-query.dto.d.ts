import { SearchQueryDto } from 'src/common/dto';
import { Gender, Role } from 'src/common/constants';
export declare class UserQueryDto extends SearchQueryDto {
    role?: Role;
    isVerified?: boolean;
    gender?: Gender;
    dateField?: string;
}
