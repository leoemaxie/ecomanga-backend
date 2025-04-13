import { BaseQueryDto } from 'src/common/dto';
export declare class CommunityQueryDto extends BaseQueryDto {
    id?: number;
    memberNumber?: number;
    userId?: string;
    top: number;
}
