import { ResetPasswordDto } from './password.dto';
declare const VerifyEmailDto_base: import("@nestjs/common").Type<Pick<ResetPasswordDto, "email" | "otp">>;
export declare class VerifyEmailDto extends VerifyEmailDto_base {
}
declare const ResendEmailDto_base: import("@nestjs/common").Type<Pick<VerifyEmailDto, "email">>;
export declare class ResendEmailDto extends ResendEmailDto_base {
}
export {};
