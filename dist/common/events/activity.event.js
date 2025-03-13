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
    UserLoggedInEvent: function() {
        return UserLoggedInEvent;
    },
    UserRegisteredEvent: function() {
        return UserRegisteredEvent;
    }
});
const _constants = require("../constants");
let UserLoggedInEvent = class UserLoggedInEvent {
    constructor(user){
        this.user = user;
        this.name = 'UserLoggedInEvent';
        this.description = 'User logged in';
        this.priority = _constants.Priority.MEDIUM;
    }
};
let UserRegisteredEvent = class UserRegisteredEvent {
    constructor(user){
        this.user = user;
    }
};

//# sourceMappingURL=activity.event.js.map