import { CreateBadgeDto } from "./create-badge.dto";
export declare class GetBadgeDto extends CreateBadgeDto {
    id: number;
    icon: string;
    issuerId: number;
}
