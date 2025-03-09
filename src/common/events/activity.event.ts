import { User } from 'src/entities';
import { Priority } from '../constants';

export class UserLoggedInEvent {
  name: string;
  description: string;
  priority: Priority;

  constructor(readonly user: User) {
    this.name = 'UserLoggedInEvent';
    this.description = 'User logged in';
    this.priority = Priority.MEDIUM;
  }
}

export class UserRegisteredEvent {
  constructor(public readonly user: User) {}
}
