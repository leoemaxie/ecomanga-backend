import { PickType } from "@nestjs/swagger";
import { ResetPasswordDto } from "./password.dto";

export class VerifyEmailDto extends PickType(ResetPasswordDto, ['email', 'otp']) {}