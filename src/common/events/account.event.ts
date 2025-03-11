import { access } from 'fs';
import { Token, User } from 'src/entities';

export class AccountCreatedEvent {
  constructor(
    public readonly user: User,
    public readonly token: Token,
  ) {}
}

export class PasswordResetEvent {
  constructor(
    public readonly user: User,
    public readonly token: Token,
  ) {}
}

export class UserLoggedOutEvent {
  constructor(
    public readonly user: User,
    public readonly device: string,
  ) {}
}

export class AccountLoggedOutEvent {
  constructor(
    public readonly userId: string,
    public readonly refreshToken: string,
  ) {}
}
