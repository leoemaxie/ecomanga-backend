"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRegisteredEvent = exports.UserLoggedInEvent = void 0;
const constants_1 = require("../constants");
class UserLoggedInEvent {
    user;
    name;
    description;
    priority;
    constructor(user) {
        this.user = user;
        this.name = 'UserLoggedInEvent';
        this.description = 'User logged in';
        this.priority = constants_1.Priority.MEDIUM;
    }
}
exports.UserLoggedInEvent = UserLoggedInEvent;
class UserRegisteredEvent {
    user;
    constructor(user) {
        this.user = user;
    }
}
exports.UserRegisteredEvent = UserRegisteredEvent;
//# sourceMappingURL=activity.event.js.map