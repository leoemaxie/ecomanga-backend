import { EntityManager } from '@mikro-orm/postgresql';
import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, VerifyCallback } from 'passport-google-oauth20';
import { UserService } from 'src/user/user.service';

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
  constructor(
    private readonly userService: UserService,
    private readonly em: EntityManager,
  ) {
    super({
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_REDIRECT_URL,
      scope: ['email', 'profile'],
    });
  }

  async validate(
    accessToken: string,
    refreshToken: string,
    profile: any,
    done: VerifyCallback,
  ): Promise<any> {
    const { name, emails, photos, phoneNo, id } = profile;
    const email = emails[0].value;
    // const userWithSocialAccount = await this.userService.findBySocialAccount(id);

    // if (userWithSocialAccount) {
    //   return done(null, userWithSocialAccount);
    // }

    // let user = await this.userService.findByEmail(email);

    // if (!user) {
    //   const newUser = {
    //     email,
    //     firstName: name.givenName,
    //     lastName: name.familyName,
    //     picture: photos[0].value,
    //     phoneNo,
    //   };

    //   user = await this.userService.createSocialUser(newUser);
    // }

    // this.userService.addSocialAccount(user, { provider: 'google', providerId: id });
    //   done(null, user);
  }
}
