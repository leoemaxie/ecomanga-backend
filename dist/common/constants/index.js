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
    Account: function() {
        return Account;
    },
    CartStatus: function() {
        return CartStatus;
    },
    CommunityRole: function() {
        return CommunityRole;
    },
    CommunityType: function() {
        return CommunityType;
    },
    DeviceType: function() {
        return DeviceType;
    },
    Gender: function() {
        return Gender;
    },
    NotificationStatus: function() {
        return NotificationStatus;
    },
    NotificationType: function() {
        return NotificationType;
    },
    OrderStatus: function() {
        return OrderStatus;
    },
    PaymentMethod: function() {
        return PaymentMethod;
    },
    PaymentStatus: function() {
        return PaymentStatus;
    },
    Priority: function() {
        return Priority;
    },
    ReactionType: function() {
        return ReactionType;
    },
    Role: function() {
        return Role;
    },
    TimePeriod: function() {
        return _filter.TimePeriod;
    },
    TokenType: function() {
        return TokenType;
    },
    timePeriodFilters: function() {
        return _filter.timePeriodFilters;
    }
});
const _filter = require("./filter");
var Account = /*#__PURE__*/ function(Account) {
    Account["CREATED"] = "created";
    Account["LOGGEDIN"] = "logged_in";
    Account["PASSWORD_RESET"] = "password_reset";
    Account["LOGGED_OUT"] = "logged_out";
    return Account;
}({});
var CartStatus = /*#__PURE__*/ function(CartStatus) {
    CartStatus["ACTIVE"] = "active";
    CartStatus["CHECKEDOUT"] = "checkedout";
    CartStatus["DELETED"] = "deleted";
    CartStatus["INACTIVE"] = "inactive";
    return CartStatus;
}({});
var CommunityRole = /*#__PURE__*/ function(CommunityRole) {
    CommunityRole["ADMIN"] = "admin";
    CommunityRole["MEMBER"] = "member";
    CommunityRole["MODERATOR"] = "moderator";
    return CommunityRole;
}({});
var CommunityType = /*#__PURE__*/ function(CommunityType) {
    CommunityType["PRIVATE"] = "private";
    CommunityType["PUBLIC"] = "public";
    return CommunityType;
}({});
var DeviceType = /*#__PURE__*/ function(DeviceType) {
    DeviceType["ANDROID"] = "android";
    DeviceType["IOS"] = "ios";
    DeviceType["UNKNOWN"] = "unknown";
    DeviceType["WEB"] = "web";
    return DeviceType;
}({});
var Gender = /*#__PURE__*/ function(Gender) {
    Gender["FEMALE"] = "Female";
    Gender["MALE"] = "Male";
    return Gender;
}({});
var NotificationStatus = /*#__PURE__*/ function(NotificationStatus) {
    NotificationStatus["READ"] = "read";
    NotificationStatus["UNREAD"] = "unread";
    return NotificationStatus;
}({});
var NotificationType = /*#__PURE__*/ function(NotificationType) {
    NotificationType["ACCOUNT"] = "account";
    NotificationType["MESSAGE"] = "message";
    NotificationType["ORDER"] = "order";
    NotificationType["OTHER"] = "other";
    NotificationType["PAYMENT"] = "payment";
    NotificationType["WELCOME"] = "welcome";
    return NotificationType;
}({});
var OrderStatus = /*#__PURE__*/ function(OrderStatus) {
    OrderStatus["COMPLETED"] = "completed";
    OrderStatus["CREATED"] = "created";
    OrderStatus["DELETED"] = "deleted";
    OrderStatus["PENDING"] = "pending";
    OrderStatus["UPDATED"] = "updated";
    return OrderStatus;
}({});
var PaymentMethod = /*#__PURE__*/ function(PaymentMethod) {
    PaymentMethod["CARD"] = "card";
    PaymentMethod["CASH"] = "cash";
    PaymentMethod["PAYPAL"] = "paypal";
    return PaymentMethod;
}({});
var PaymentStatus = /*#__PURE__*/ function(PaymentStatus) {
    PaymentStatus["FAILED"] = "failed";
    PaymentStatus["PENDING"] = "pending";
    PaymentStatus["SUCCESS"] = "success";
    return PaymentStatus;
}({});
var Priority = /*#__PURE__*/ function(Priority) {
    Priority["HIGH"] = "high";
    Priority["LOW"] = "low";
    Priority["MEDIUM"] = "medium";
    return Priority;
}({});
var ReactionType = /*#__PURE__*/ function(ReactionType) {
    ReactionType["ANGRY"] = "angry";
    ReactionType["DISLIKE"] = "dislike";
    ReactionType["LIKE"] = "like";
    ReactionType["LOVE"] = "love";
    ReactionType["SAD"] = "sad";
    ReactionType["SHARE"] = "share";
    ReactionType["WOW"] = "wow";
    return ReactionType;
}({});
var Role = /*#__PURE__*/ function(Role) {
    Role["ADMIN"] = "admin";
    Role["GUEST"] = "guest";
    Role["USER"] = "user";
    return Role;
}({});
var TokenType = /*#__PURE__*/ function(TokenType) {
    TokenType[TokenType["EMAIL_VERIFICATION"] = 1] = "EMAIL_VERIFICATION";
    TokenType[TokenType["PASSWORD_RESET"] = 0] = "PASSWORD_RESET";
    TokenType[TokenType["PHONE_VERIFICATION"] = 2] = "PHONE_VERIFICATION";
    return TokenType;
}({});

//# sourceMappingURL=index.js.map