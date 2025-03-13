export declare enum Account {
    CREATED = "created",
    LOGGEDIN = "logged_in",
    PASSWORD_RESET = "password_reset",
    LOGGED_OUT = "logged_out"
}
export declare enum CartStatus {
    ACTIVE = "active",
    CHECKEDOUT = "checkedout",
    DELETED = "deleted",
    INACTIVE = "inactive"
}
export declare enum CommunityRole {
    ADMIN = "admin",
    MEMBER = "member",
    MODERATOR = "moderator"
}
export declare enum CommunityType {
    PRIVATE = "private",
    PUBLIC = "public"
}
export declare enum DeviceType {
    ANDROID = "android",
    IOS = "ios",
    UNKNOWN = "unknown",
    WEB = "web"
}
export declare enum Gender {
    FEMALE = "Female",
    MALE = "Male"
}
export declare enum NotificationStatus {
    READ = "read",
    UNREAD = "unread"
}
export declare enum NotificationType {
    ACCOUNT = "account",
    MESSAGE = "message",
    ORDER = "order",
    OTHER = "other",
    PAYMENT = "payment",
    WELCOME = "welcome"
}
export declare enum OrderStatus {
    COMPLETED = "completed",
    CREATED = "created",
    DELETED = "deleted",
    PENDING = "pending",
    UPDATED = "updated"
}
export declare enum PaymentMethod {
    CARD = "card",
    CASH = "cash",
    PAYPAL = "paypal"
}
export declare enum PaymentStatus {
    FAILED = "failed",
    PENDING = "pending",
    SUCCESS = "success"
}
export declare enum Priority {
    HIGH = "high",
    LOW = "low",
    MEDIUM = "medium"
}
export declare enum ReactionType {
    ANGRY = "angry",
    DISLIKE = "dislike",
    LIKE = "like",
    LOVE = "love",
    SAD = "sad",
    SHARE = "share",
    WOW = "wow"
}
export declare enum Role {
    ADMIN = "admin",
    GUEST = "guest",
    USER = "user"
}
export declare enum TokenType {
    EMAIL_VERIFICATION = 1,
    PASSWORD_RESET = 0,
    PHONE_VERIFICATION = 2
}
export { timePeriodFilters } from './filter';
export { TimePeriod } from './filter';
