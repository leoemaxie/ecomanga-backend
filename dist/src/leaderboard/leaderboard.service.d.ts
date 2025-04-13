import { CreateLeaderboardDto } from './dto/create-leaderboard.dto';
import { UpdateLeaderboardDto } from './dto/update-leaderboard.dto';
export declare class LeaderboardService {
    create(createLeaderboardDto: CreateLeaderboardDto): string;
    findAll(): string;
    findOne(id: number): string;
    update(id: number, updateLeaderboardDto: UpdateLeaderboardDto): string;
    remove(id: number): string;
}
