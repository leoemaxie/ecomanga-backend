import { Token, User } from "src/entities";

export class AccountCreatedEvent {
  constructor(
    public readonly user: User,
    public readonly token: Token,
  ) {
  }
}

export class PasswordResetEvent {
  constructor(
    public readonly user: User,
    public readonly token: Token,
  ) {
  }
}

