import { Repository, DataSource } from 'typeorm';
import { CheckInRecord } from './entities/check-in-record.entity';
import { PointTransaction } from './entities/point-transaction.entity';
import { UsersService } from '../users/users.service';
export declare class PointsService {
    private checkInRepository;
    private transactionRepository;
    private usersService;
    private dataSource;
    constructor(checkInRepository: Repository<CheckInRecord>, transactionRepository: Repository<PointTransaction>, usersService: UsersService, dataSource: DataSource);
    checkIn(userId: string): Promise<{
        message: string;
        pointsEarned: number;
    }>;
    getHistory(userId: string): Promise<PointTransaction[]>;
}
