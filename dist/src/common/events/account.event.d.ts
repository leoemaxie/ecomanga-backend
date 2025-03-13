import { Token, User } from 'src/entities';
export declare class AccountCreatedEvent {
    readonly user: User;
    readonly token: Token;
    constructor(user: User, token: Token);
}
export declare class PasswordResetEvent {
    readonly user: User;
    readonly token: Token;
    constructor(user: User, token: Token);
}
export declare class UserLoggedOutEvent {
    readonly user: User;
    readonly device: string;
    constructor(user: User, device: string);
}
export declare class AccountLoggedOutEvent {
    readonly userId: string;
    readonly refreshToken: string;
    constructor(userId: string, refreshToken: string);
}
