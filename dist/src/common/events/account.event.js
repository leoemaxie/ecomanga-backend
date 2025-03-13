"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccountLoggedOutEvent = exports.UserLoggedOutEvent = exports.PasswordResetEvent = exports.AccountCreatedEvent = void 0;
class AccountCreatedEvent {
    user;
    token;
    constructor(user, token) {
        this.user = user;
        this.token = token;
    }
}
exports.AccountCreatedEvent = AccountCreatedEvent;
class PasswordResetEvent {
    user;
    token;
    constructor(user, token) {
        this.user = user;
        this.token = token;
    }
}
exports.PasswordResetEvent = PasswordResetEvent;
class UserLoggedOutEvent {
    user;
    device;
    constructor(user, device) {
        this.user = user;
        this.device = device;
    }
}
exports.UserLoggedOutEvent = UserLoggedOutEvent;
class AccountLoggedOutEvent {
    userId;
    refreshToken;
    constructor(userId, refreshToken) {
        this.userId = userId;
        this.refreshToken = refreshToken;
    }
}
exports.AccountLoggedOutEvent = AccountLoggedOutEvent;
//# sourceMappingURL=account.event.js.map