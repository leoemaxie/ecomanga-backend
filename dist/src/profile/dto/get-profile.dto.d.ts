import { BillingAddress } from 'src/entities';
import { GetUserDto } from 'src/user/dto';
export declare class GetProfileDto extends GetUserDto {
    userId: number;
    email: string;
    phoneNo: string;
    balance: number;
    isVerified: boolean;
    billingAddress: BillingAddress;
    badgeCount: number;
    emailVerifiedAt: Date;
    phoneNoVerifiedAt: Date;
    challengeCount: number;
    followingCount: number;
    followerCount: number;
    updatedAt: Date;
}
