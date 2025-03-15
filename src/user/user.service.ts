import {
  ConflictException,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { EntityManager, Transactional } from '@mikro-orm/postgresql';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { v2 as cloudinary } from 'cloudinary';
import { LoginDevice, Token, User, UserLogin } from '../entities';
import { HelperService } from 'src/common/services';
import {
  CreateUserDto,
  GetUserDto,
  ListUserDto,
  UpdateUserDto,
  UserQueryDto,
} from './dto';
import { Account, DeviceType, Role, TokenType } from 'src/common/constants';
import { AccountCreatedEvent } from 'src/common/events';
import { FileUploadResponseDto } from 'src/common/dto';

@Injectable()
export class UserService {
  constructor(
    private readonly eventEmitter: EventEmitter2,
    private readonly em: EntityManager,
    private readonly hs: HelperService,
    private readonly configService: ConfigService,
  ) {
    cloudinary.config({
      cloud_name: this.configService.get('CLOUDINARY_CLOUD_NAME'),
      api_key: this.configService.get('CLOUDINARY_API_KEY'),
      api_secret: this.configService.get('CLOUDINARY_API_SECRET'),
    });
  }

  async create(dto: CreateUserDto) {
    const duplicateFields = await this.findDuplicateFields({
      email: dto.email,
      username: dto.username,
      phoneNo: dto.phoneNo,
    });
    // const existingUser = await this.em.findOneOrFail(User, {
    //   $or: [
    //     { email: dto.email },
    //     { username: dto.username },
    //     { phoneNo: dto.phoneNo },
    //   ],
    // }, { strict: true, failHandler: (entityName) => new ConflictException(`${entityName} exists`) });

    if (duplicateFields.length) {
      throw new ConflictException(
        duplicateFields.map((field) => `${field} already exists`),
      );
    }
    const user = new User(dto);
    const token = new Token({
      user,
      type: TokenType.EMAIL_VERIFICATION,
    });

    await this.em.persistAndFlush([user, token]);
    this.eventEmitter.emitAsync(
      Account.CREATED,
      new AccountCreatedEvent(user, token),
    );
    return this.hs.mapEntityToDto(user, GetUserDto);
  }

  async findOne(userId: string) {
    const user = await this.findById(userId);
    return this.hs.mapEntityToDto(user, GetUserDto);
  }

  async createSocialUser(user: any): Promise<User> {
    await this.em.persistAndFlush(user);
    return this.findByEmail(user.email);
  }

  async update(
    userId: string,
    user: User,
    updateUserDto: UpdateUserDto,
  ): Promise<User> {
    if (user.userId !== userId) {
      throw new ForbiddenException('You are not allowed to delete this user');
    }

    this.em.assign(user, updateUserDto);
    await this.em.persistAndFlush(user);
    return user;
  }

  async remove(userId: string, user: User): Promise<void> {
    if (user.userId !== userId) {
      throw new ForbiddenException('You are not allowed to delete this user');
    }
    //TODO: Anonymise user posts, comments, reactions
    await this.removePicture(user);
    await this.em.removeAndFlush(user);
  }

  async findDuplicateFields(
    fields: Partial<Record<keyof User, string>>,
  ): Promise<string[]> {
    const existingUser = await this.em.findOne(User, {
      $or: Object.entries(fields).map(([key, value]) => ({ [key]: value })),
    });

    if (!existingUser) {
      return [];
    }

    return Object.keys(fields).filter(
      (key) => existingUser[key] === fields[key],
    );
  }

  async findById(userId: string): Promise<User> {
    return this.findByProperty('userId', userId);
  }

  private async findByProperty(key: keyof User, value: string): Promise<User> {
    return await this.em.findOneOrFail(
      User,
      { [key]: value },
      { populate: false },
    );
  }

  async findByUsername(username: string): Promise<User> {
    return this.findByProperty('username', username);
  }

  async findByEmail(email: string): Promise<User> {
    return this.findByProperty('email', email);
  }

  async findAll(query: UserQueryDto) {
    const fields = this.hs.getFieldsFromDto(User, ListUserDto);
    const users = await this.em.find(
      User,
      {
        ...this.hs.buildSearchQuery(query, [
          'username',
          'firstName',
          'lastName',
        ]),
        ...(query.role && { role: query.role }),
        role: { $ne: Role.ADMIN },
      },
      {
        ...this.hs.buildQuery(query, fields),
        fields,
      },
    );

    return users;
  }

  async uploadPicture(
    user: User,
    file: Express.Multer.File,
  ): Promise<FileUploadResponseDto> {
    const result = await new Promise<{ secure_url: string }>(
      (resolve, reject) => {
        cloudinary.uploader
          .upload_stream(
            {
              folder: 'users',
              public_id: user.userId,
              resource_type: 'image',
              overwrite: true,
              transformation: {
                width: 400,
                height: 400,
                crop: 'fill',
              },
            },
            (error, result) => {
              if (error) return reject(error);
              resolve(result);
            },
          )
          .end(file.buffer);
      },
    );
    user.picture = result.secure_url;
    await this.em.persistAndFlush(user);
    return { url: result.secure_url };
  }

  async removePicture(user: User): Promise<void> {
    if (user.picture) {
      await cloudinary.uploader.destroy(user.picture);
      user.picture = null;
      await this.em.persistAndFlush(user);
    }
  }

  @Transactional()
  async login(user: User, deviceId?: number): Promise<User> {
    if (!deviceId) return user;
    let device = await this.em.findOneOrFail(LoginDevice, {
      user,
      id: deviceId,
    });
    const userLogin = await this.em.findOneOrFail(UserLogin, { user });

    if (device) {
      device.lastLogin = new Date();
      device.loginIp = userLogin?.lastLoginIp ?? 'Unknown';
      device.loginLocation = userLogin?.lastLoginLocation ?? 'Unknown';
    } else {
      device = new LoginDevice({
        name: 'Unknown',
        type: DeviceType.UNKNOWN,
        loginIp: userLogin?.lastLoginIp ?? 'Unknown',
        loginTime: new Date(),
        loginLocation: userLogin?.lastLoginLocation ?? 'Unknown',
        lastLogin: new Date(),
        user,
      });
    }

    await this.em.persistAndFlush([device, user]);
    return user;
  }
}
