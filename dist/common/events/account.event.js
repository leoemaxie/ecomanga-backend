"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    AccountCreatedEvent: function() {
        return AccountCreatedEvent;
    },
    AccountLoggedOutEvent: function() {
        return AccountLoggedOutEvent;
    },
    PasswordResetEvent: function() {
        return PasswordResetEvent;
    },
    UserLoggedOutEvent: function() {
        return UserLoggedOutEvent;
    }
});
let AccountCreatedEvent = class AccountCreatedEvent {
    constructor(user, token){
        this.user = user;
        this.token = token;
    }
};
let PasswordResetEvent = class PasswordResetEvent {
    constructor(user, token){
        this.user = user;
        this.token = token;
    }
};
let UserLoggedOutEvent = class UserLoggedOutEvent {
    constructor(user, device){
        this.user = user;
        this.device = device;
    }
};
let AccountLoggedOutEvent = class AccountLoggedOutEvent {
    constructor(userId, refreshToken){
        this.userId = userId;
        this.refreshToken = refreshToken;
    }
};

//# sourceMappingURL=account.event.js.map