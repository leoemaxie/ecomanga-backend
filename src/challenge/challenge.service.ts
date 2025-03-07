import { Injectable, NotFoundException } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { Request } from 'express';
import { Challenge, User } from 'src/entities';
import {
  CreateChallengeDto,
  GetChallengeDto,
  ListChallengeDto,
  ChallengeQueryDto,
  UpdateChallengeDto,
} from './dto';
import { MappedData } from 'src/common/dto';
import { HelperService } from 'src/common/services';

@Injectable()
export class ChallengeService {
  constructor(
    private readonly em: EntityManager,
    private readonly hs: HelperService,
  ) {}

  async create(
    dto: CreateChallengeDto,
    user: User,
  ): Promise<MappedData<Challenge>> {
    const challenge = new Challenge({ ...dto, creator: user });
    await this.em.persistAndFlush(challenge);
    return this.hs.mapData(challenge);
  }

  async update(
    id: number,
    userId: number,
    dto: UpdateChallengeDto,
  ): Promise<MappedData<Challenge>> {
    const challenge = await this.em.findOneOrFail(Challenge, {
      id,
      creator: userId,
    });
    challenge.assign(dto);
    await this.em.flush();
    return this.hs.mapData(challenge);
  }

  async findOne(id: number, userId: number): Promise<MappedData<Challenge>> {
    const challenge = await this.em.findOneOrFail(Challenge, {
      id,
      creator: userId,
    });
    return this.hs.mapData(challenge);
  }

  async findAll(
    req: Request,
    userId: number,
    query: ChallengeQueryDto,
  ): Promise<MappedData<Challenge[]>> {
    const [challenges, count] = await this.em.findAndCount(Challenge, {
      ...query,
      creator: userId,
    });
    return this.hs.paginate(
      challenges,
      this.hs.computePagination(req, query, count),
    );
  }

  async remove(id: number, userId: number): Promise<void> {
    await this.em.nativeDelete(Challenge, { id, creator: userId });
  }

  async removeAll(userId: number): Promise<void> {
    await this.em.nativeDelete(Challenge, { creator: userId });
  }
}
