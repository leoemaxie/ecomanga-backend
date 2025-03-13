import { CreateUserDto } from 'src/user/dto';
declare const ResetPasswordDto_base: import("@nestjs/common").Type<Pick<CreateUserDto, "email" | "password">>;
export declare class ResetPasswordDto extends ResetPasswordDto_base {
    otp: string;
}
declare const ForgotPasswordDto_base: import("@nestjs/common").Type<Pick<CreateUserDto, "email">>;
export declare class ForgotPasswordDto extends ForgotPasswordDto_base {
}
export declare class ForgotPasswordResponseDto {
    message: string;
    passwordResetCount: number;
}
export {};
