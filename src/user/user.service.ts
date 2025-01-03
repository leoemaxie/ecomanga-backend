import { ConflictException, Injectable } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { v2 as cloudinary } from 'cloudinary';
import { Request } from 'express';
import { User } from '../entities/user.entity';
import {
  Pagination,
  PaginationQuery,
  FileUploadResponseDto,
  PaginatedResponse,
} from 'src/common/dto';
import { HelperService } from 'src/common/services';
import { MappedData } from 'src/common/dto';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
  constructor(
    private readonly em: EntityManager,
    private readonly hp: HelperService,
  ) {}

  async create(dto: CreateUserDto): Promise<MappedData<User>> {
    if (!(await this.isUnique({ email: dto.email, username: dto.username }))) {
      throw new ConflictException('Email or username already taken');
    }

    const user = new User(dto);
    await this.em.persistAndFlush(user);
    return this.hp.mapData(user);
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

  async update(user: User, updateUserDto: UpdateUserDto): Promise<User> {
    this.em.assign(user, updateUserDto);
    await this.em.persistAndFlush(user);
    return user;
  }

  async remove(user: User): Promise<void> {
    await cloudinary.uploader.destroy(user.picture);
    this.em.remove(user);
    await this.em.flush();
  }

  async isUnique(
    fields: Partial<Record<keyof User, string>>,
  ): Promise<boolean> {
    const conditions = Object.entries(fields).map(([key, value]) => ({
      [key]: value,
    }));
    return !(await this.em.findOne(User, { $or: conditions }));
  }

  async findById(id: string): Promise<User | null> {
    return this.em.findOne(User, { id });
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.em.findOne(User, { email });
  }

  async findAll(
    req: Request,
    query: PaginationQuery,
  ): Promise<PaginatedResponse<User>> {
    const [items, total] = await this.em.findAndCount(
      User,
      {},
      {
        limit: query.limit,
        offset: query.offset,
      },
    );

    return this.hp.paginate(
      items,
      this.hp.computePagination(req, query, total),
    );
  }

  async uploadPicture(
    user: User,
    file: Express.Multer.File,
  ): Promise<FileUploadResponseDto> {
    const { secure_url } = await cloudinary.uploader.upload(file.path);
    user.picture = secure_url;
    await this.em.persistAndFlush(user);
    return { data: { url: secure_url } };
  }

  async removePicture(user: User) {
    await cloudinary.uploader.destroy(user.picture);
    user.picture = undefined;
    await this.em.persistAndFlush(user);
  }
}
