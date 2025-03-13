import { LeaderboardService } from './leaderboard.service';
import { CreateLeaderboardDto } from './dto/create-leaderboard.dto';
import { UpdateLeaderboardDto } from './dto/update-leaderboard.dto';
export declare class LeaderboardController {
    private readonly leaderboardService;
    constructor(leaderboardService: LeaderboardService);
    create(createLeaderboardDto: CreateLeaderboardDto): string;
    findAll(): string;
    findOne(id: string): string;
    update(id: string, updateLeaderboardDto: UpdateLeaderboardDto): string;
    remove(id: string): string;
}
