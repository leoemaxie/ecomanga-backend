import { AuthService } from './auth.service';
import { CreateUserDto } from 'src/user/dto/create-user.dto';
import { UserService } from 'src/user/user.service';
import { ForgotPasswordDto, LoginDto, LogoutDto, RefreshDto, RefreshResponseDto, ResendEmailDto, ResetPasswordDto, VerifyEmailDto } from './dto';
import { GetProfileDto } from 'src/profile/dto';
export declare class AuthController {
    private readonly authService;
    private readonly userService;
    constructor(authService: AuthService, userService: UserService);
    googleAuth(req: any): void;
    googleAuthRedirect(req: any): Promise<import("../entities").User | "No user from google">;
    facebookAuth(req: any): void;
    login(loginDto: LoginDto): Promise<import("./dto").LoginResponseDto>;
    logout(logoutDto: LogoutDto): Promise<void>;
    register(createUserDto: CreateUserDto): Promise<GetProfileDto>;
    refresh(refreshDto: RefreshDto): Promise<RefreshResponseDto>;
    verifyEmail(dto: VerifyEmailDto): Promise<void>;
    resendEmail(dto: ResendEmailDto): Promise<void>;
    forgotPassword(dto: ForgotPasswordDto): Promise<import("./dto").ForgotPasswordResponseDto>;
    resetPassword(dto: ResetPasswordDto): Promise<import("./dto").LoginResponseDto>;
}
