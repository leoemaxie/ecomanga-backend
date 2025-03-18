import { GetUserDto } from 'src/user/dto';
export declare class GetProfileDto extends GetUserDto {
    userId: string;
    email: string;
    phoneNo: string;
    balance: number;
    isVerified: boolean;
    emailVerifiedAt: Date;
    phoneNoVerifiedAt: Date;
    challengeCount: number;
    followingCount: number;
    followerCount: number;
    badgeCount: number;
    createdAt: Date;
    updatedAt: Date;
}
