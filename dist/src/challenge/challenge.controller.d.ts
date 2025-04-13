import { CreateChallengeDto, ChallengeQueryDto, UpdateChallengeDto } from './dto';
import { ChallengeService } from './challenge.service';
import { User as UserEntity } from 'src/entities';
export declare class ChallengeController {
    private readonly challengeService;
    constructor(challengeService: ChallengeService);
    create(user: UserEntity, createChallengeDto: CreateChallengeDto): Promise<import("src/entities").Challenge>;
    update(id: number, userId: number, updateChallengeDto: UpdateChallengeDto): Promise<import("src/entities").Challenge>;
    findOne(id: number, userId: number): Promise<import("src/entities").Challenge>;
    findAll(userId: number, query: ChallengeQueryDto): Promise<import("src/entities").Challenge[]>;
    remove(id: number, userId: number): Promise<void>;
    removeAll(userId: number): Promise<void>;
}
