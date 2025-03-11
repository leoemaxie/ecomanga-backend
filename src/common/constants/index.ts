export enum Account {
  CREATED = 'created',
  LOGGEDIN = 'logged_in',
  PASSWORD_RESET = 'password_reset',
  LOGGED_OUT = 'logged_out',
}

export enum CartStatus {
  ACTIVE = 'active',
  CHECKEDOUT = 'checkedout',
  DELETED = 'deleted',
  INACTIVE = 'inactive',
}

export enum CommunityRole {
  ADMIN = 'admin',
  MEMBER = 'member',
  MODERATOR = 'moderator',
}

export enum CommunityType {
  PRIVATE = 'private',
  PUBLIC = 'public',
}

export enum DeviceType {
  ANDROID = 'android',
  IOS = 'ios',
  UNKNOWN = 'unknown',
  WEB = 'web',
}

export enum Gender {
  FEMALE = 'Female',
  MALE = 'Male',
}

export enum NotificationStatus {
  READ = 'read',
  UNREAD = 'unread',
}

export enum NotificationType {
  ACCOUNT = 'account',
  MESSAGE = 'message',
  ORDER = 'order',
  OTHER = 'other',
  PAYMENT = 'payment',
  WELCOME = 'welcome',
}

export enum OrderStatus {
  COMPLETED = 'completed',
  CREATED = 'created',
  DELETED = 'deleted',
  PENDING = 'pending',
  UPDATED = 'updated',
}

export enum PaymentMethod {
  CARD = 'card',
  CASH = 'cash',
  PAYPAL = 'paypal',
}

export enum PaymentStatus {
  FAILED = 'failed',
  PENDING = 'pending',
  SUCCESS = 'success',
}

export enum Priority {
  HIGH = 'high',
  LOW = 'low',
  MEDIUM = 'medium',
}

export enum ReactionType {
  ANGRY = 'angry',
  DISLIKE = 'dislike',
  LIKE = 'like',
  LOVE = 'love',
  SAD = 'sad',
  SHARE = 'share',
  WOW = 'wow',
}

export enum Role {
  ADMIN = 'admin',
  GUEST = 'guest',
  USER = 'user',
}

export enum TokenType {
  EMAIL_VERIFICATION = 1,
  PASSWORD_RESET = 0,
  PHONE_VERIFICATION = 2,
}

export { timePeriodFilters } from './filter';
export { TimePeriod } from './filter';
