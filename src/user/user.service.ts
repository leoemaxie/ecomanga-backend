import { ConflictException, Injectable } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { v2 as cloudinary } from 'cloudinary';
import { User } from '../entities/user.entity';
import { SocialAccount } from '../entities/social-account.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
  constructor(private readonly em: EntityManager) {}

  async create(dto: CreateUserDto): Promise<User> {
    if (await this.findByEmail(dto.email)) {
      throw new ConflictException('Email already taken');
    }

    const user = new User(dto);
    await this.em.persistAndFlush(user);
    return this.findByEmail(user.email);
  }
  // async addSocialAccount(
  //   user: User,
  //   socialAccount: { provider: string; providerId: string },
  // ): Promise<User> {
  //   user.socialAccounts.add(
  //     new SocialAccount(
  //       socialAccount.providerId,
  //       socialAccount.provider,
  //       user
  //     ),
  //   );
  //   await this.em.flush();
  //   return user;
  // }

  async createSocialUser(user: any): Promise<User> {
    await this.em.persistAndFlush(user);
    return this.findByEmail(user.email);
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.em.findOneOrFail(User, { id });
    this.em.assign(user, updateUserDto);
    await this.em.persistAndFlush(user);
    return user;
  }

  async remove(id: string): Promise<void> {
    const user = await this.em.findOneOrFail(User, { id });
    this.em.remove(user);
    await this.em.flush();
  }

  async findById(id: string): Promise<User | null> {
    return this.em.findOne(User, { id });
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.em.findOne(User, { email });
  }

  async findAll(): Promise<User[]> {
    return this.em.find(User, {});
  }

  async uploadPicture(id: string, file: Express.Multer.File): Promise<User> {
    const user = await this.em.findOneOrFail(User, { id });
    const { secure_url } = await cloudinary.uploader.upload(file.path);
    user.picture = secure_url;
    await this.em.persistAndFlush(user);
    return user;
  }
}
