"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TimePeriod = exports.timePeriodFilters = exports.TokenType = exports.Role = exports.ReactionType = exports.Priority = exports.PaymentStatus = exports.PaymentMethod = exports.OrderStatus = exports.NotificationType = exports.NotificationStatus = exports.Gender = exports.DeviceType = exports.CommunityType = exports.CommunityRole = exports.CartStatus = exports.Account = void 0;
var Account;
(function (Account) {
    Account["CREATED"] = "created";
    Account["LOGGEDIN"] = "logged_in";
    Account["PASSWORD_RESET"] = "password_reset";
    Account["LOGGED_OUT"] = "logged_out";
})(Account || (exports.Account = Account = {}));
var CartStatus;
(function (CartStatus) {
    CartStatus["ACTIVE"] = "active";
    CartStatus["CHECKEDOUT"] = "checkedout";
    CartStatus["DELETED"] = "deleted";
    CartStatus["INACTIVE"] = "inactive";
})(CartStatus || (exports.CartStatus = CartStatus = {}));
var CommunityRole;
(function (CommunityRole) {
    CommunityRole["ADMIN"] = "admin";
    CommunityRole["MEMBER"] = "member";
    CommunityRole["MODERATOR"] = "moderator";
})(CommunityRole || (exports.CommunityRole = CommunityRole = {}));
var CommunityType;
(function (CommunityType) {
    CommunityType["PRIVATE"] = "private";
    CommunityType["PUBLIC"] = "public";
})(CommunityType || (exports.CommunityType = CommunityType = {}));
var DeviceType;
(function (DeviceType) {
    DeviceType["ANDROID"] = "android";
    DeviceType["IOS"] = "ios";
    DeviceType["UNKNOWN"] = "unknown";
    DeviceType["WEB"] = "web";
})(DeviceType || (exports.DeviceType = DeviceType = {}));
var Gender;
(function (Gender) {
    Gender["FEMALE"] = "Female";
    Gender["MALE"] = "Male";
})(Gender || (exports.Gender = Gender = {}));
var NotificationStatus;
(function (NotificationStatus) {
    NotificationStatus["READ"] = "read";
    NotificationStatus["UNREAD"] = "unread";
})(NotificationStatus || (exports.NotificationStatus = NotificationStatus = {}));
var NotificationType;
(function (NotificationType) {
    NotificationType["ACCOUNT"] = "account";
    NotificationType["MESSAGE"] = "message";
    NotificationType["ORDER"] = "order";
    NotificationType["OTHER"] = "other";
    NotificationType["PAYMENT"] = "payment";
    NotificationType["WELCOME"] = "welcome";
})(NotificationType || (exports.NotificationType = NotificationType = {}));
var OrderStatus;
(function (OrderStatus) {
    OrderStatus["COMPLETED"] = "completed";
    OrderStatus["CREATED"] = "created";
    OrderStatus["DELETED"] = "deleted";
    OrderStatus["PENDING"] = "pending";
    OrderStatus["UPDATED"] = "updated";
})(OrderStatus || (exports.OrderStatus = OrderStatus = {}));
var PaymentMethod;
(function (PaymentMethod) {
    PaymentMethod["CARD"] = "card";
    PaymentMethod["CASH"] = "cash";
    PaymentMethod["PAYPAL"] = "paypal";
})(PaymentMethod || (exports.PaymentMethod = PaymentMethod = {}));
var PaymentStatus;
(function (PaymentStatus) {
    PaymentStatus["FAILED"] = "failed";
    PaymentStatus["PENDING"] = "pending";
    PaymentStatus["SUCCESS"] = "success";
})(PaymentStatus || (exports.PaymentStatus = PaymentStatus = {}));
var Priority;
(function (Priority) {
    Priority["HIGH"] = "high";
    Priority["LOW"] = "low";
    Priority["MEDIUM"] = "medium";
})(Priority || (exports.Priority = Priority = {}));
var ReactionType;
(function (ReactionType) {
    ReactionType["ANGRY"] = "angry";
    ReactionType["DISLIKE"] = "dislike";
    ReactionType["LIKE"] = "like";
    ReactionType["LOVE"] = "love";
    ReactionType["SAD"] = "sad";
    ReactionType["SHARE"] = "share";
    ReactionType["WOW"] = "wow";
})(ReactionType || (exports.ReactionType = ReactionType = {}));
var Role;
(function (Role) {
    Role["ADMIN"] = "admin";
    Role["GUEST"] = "guest";
    Role["USER"] = "user";
})(Role || (exports.Role = Role = {}));
var TokenType;
(function (TokenType) {
    TokenType[TokenType["EMAIL_VERIFICATION"] = 1] = "EMAIL_VERIFICATION";
    TokenType[TokenType["PASSWORD_RESET"] = 0] = "PASSWORD_RESET";
    TokenType[TokenType["PHONE_VERIFICATION"] = 2] = "PHONE_VERIFICATION";
})(TokenType || (exports.TokenType = TokenType = {}));
var filter_1 = require("./filter");
Object.defineProperty(exports, "timePeriodFilters", { enumerable: true, get: function () { return filter_1.timePeriodFilters; } });
var filter_2 = require("./filter");
Object.defineProperty(exports, "TimePeriod", { enumerable: true, get: function () { return filter_2.TimePeriod; } });
//# sourceMappingURL=index.js.map