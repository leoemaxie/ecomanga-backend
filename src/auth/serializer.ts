import { PassportSerializer } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { User } from 'src/entities/user.entity';

@Injectable()
export class SessionSerializer extends PassportSerializer {
  constructor(private readonly userService: UserService) {
    super();
  }

  serializeUser(user: User, done: (err: Error, user: User) => void): void {
    done(null, user);
  }

  async deserializeUser(
    user: User,
    done: (err: Error, user: User) => void,
  ): Promise<void> {
    const foundUser = await this.userService.findById(user.userId);

    if (!foundUser) {
      return done(new Error('User not found'), null);
    }

    done(null, foundUser);
  }
}
