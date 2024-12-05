import { Injectable } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { v2 as cloudinary } from 'cloudinary';
import argon2 from 'argon2';
import { User } from '../entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
  constructor(private readonly em: EntityManager) {}

  async create(user: CreateUserDto): Promise<User> {
    user.password = await argon2.hash(user.password);
    await this.em.persistAndFlush(user);
    return this.em.findOneOrFail(User, { email: user.email });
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

  async findUserById(id: string): Promise<User | null> {
    return this.em.findOne(User, { id });
  }

  async findUserByEmail(email: string): Promise<User | null> {
    return this.em.findOne(User, { email });
  }

  async findAll(): Promise<User[]> {
    return this.em.find(User, {});
  }

  async verifyPassword(password: string, hash: string): Promise<boolean> {
    return argon2.verify(hash, password);
  }

  async uploadProfilePicture(id: string, file: Express.Multer.File): Promise<User> {
    const user = await this.em.findOneOrFail(User, { id });
    const { secure_url } = await cloudinary.uploader.upload(file.path);
    user.picture = secure_url;
    await this.em.persistAndFlush(user);
    return user;
  }
  

}
