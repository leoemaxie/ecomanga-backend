import { Base } from './base.entity';
import { User } from './user.entity';
import { TokenType } from '../common/constants';
export declare class Token extends Base {
    otp?: string;
    type: TokenType;
    count?: number;
    numericOtp?: string;
    expiresAt?: Date;
    user: User;
    private generateOtp;
    hashOtp(): Promise<void>;
    verifyOtp(otp: string): Promise<boolean>;
    formatExpiresAt({ year, month, day, hour, minute, hour12, }: {
        year?: "numeric" | "2-digit";
        month?: "numeric" | "2-digit" | "long" | "short" | "narrow";
        day?: "numeric" | "2-digit";
        hour?: "numeric" | "2-digit";
        minute?: "numeric" | "2-digit";
        hour12?: boolean;
    }): string;
    constructor(partial: Partial<Token>);
}
