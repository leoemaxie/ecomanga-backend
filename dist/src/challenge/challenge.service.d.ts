import { EntityManager } from '@mikro-orm/postgresql';
import { Challenge, User } from 'src/entities';
import { CreateChallengeDto, ChallengeQueryDto, UpdateChallengeDto } from './dto';
import { HelperService } from 'src/common/services';
export declare class ChallengeService {
    private readonly em;
    private readonly hs;
    constructor(em: EntityManager, hs: HelperService);
    create(dto: CreateChallengeDto, user: User): Promise<Challenge>;
    update(id: number, userId: number, dto: UpdateChallengeDto): Promise<Challenge>;
    findOne(id: number, userId: number): Promise<Challenge>;
    findAll(userId: number, query: ChallengeQueryDto): Promise<Challenge[]>;
    remove(id: number, userId: number): Promise<void>;
    removeAll(userId: number): Promise<void>;
}
