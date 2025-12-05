import { User } from '../../users/entities/user.entity';
export declare class CheckInRecord {
    id: number;
    userId: string;
    checkInDate: string;
    pointsEarned: number;
    createdAt: Date;
    user: User;
}
