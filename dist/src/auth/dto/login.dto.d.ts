export declare class LoginDto {
    email: string;
    password: string;
    deviceId?: number;
}
export declare class LoginResponseDto {
    userId: string;
    accessToken: string;
    refreshToken: string;
}
