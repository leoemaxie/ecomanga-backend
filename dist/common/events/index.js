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
        return _accountevent.AccountCreatedEvent;
    },
    AccountLoggedOutEvent: function() {
        return _accountevent.AccountLoggedOutEvent;
    },
    OrderCompletedEvent: function() {
        return _orderevent.OrderCompletedEvent;
    },
    OrderCreatedEvent: function() {
        return _orderevent.OrderCreatedEvent;
    },
    OrderDeletedEvent: function() {
        return _orderevent.OrderDeletedEvent;
    },
    PasswordResetEvent: function() {
        return _accountevent.PasswordResetEvent;
    },
    PaymentCompletedEvent: function() {
        return _paymentevent.PaymentCompletedEvent;
    },
    UserLoggedInEvent: function() {
        return _activityevent.UserLoggedInEvent;
    },
    UserRegisteredEvent: function() {
        return _activityevent.UserRegisteredEvent;
    }
});
const _accountevent = require("./account.event");
const _orderevent = require("./order.event");
const _paymentevent = require("./payment.event");
const _activityevent = require("./activity.event");

//# sourceMappingURL=index.js.map