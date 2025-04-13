import { User } from 'src/entities';
import { Priority } from '../constants';
export declare class UserLoggedInEvent {
    readonly user: User;
    name: string;
    description: string;
    priority: Priority;
    constructor(user: User);
}
export declare class UserRegisteredEvent {
    readonly user: User;
    constructor(user: User);
}
