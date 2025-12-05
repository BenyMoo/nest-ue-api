import { Repository, DataSource } from 'typeorm';
import { MembershipTier } from './entities/membership-tier.entity';
import { UsersService } from '../users/users.service';
export declare class MembershipService {
    private tierRepository;
    private usersService;
    private dataSource;
    constructor(tierRepository: Repository<MembershipTier>, usersService: UsersService, dataSource: DataSource);
    getTiers(): Promise<MembershipTier[]>;
    redeem(userId: string, tierId: number): Promise<{
        message: string;
        newLevel: string;
        expiresAt: Date;
    }>;
}
