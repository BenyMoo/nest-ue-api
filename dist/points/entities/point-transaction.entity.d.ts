import { User } from '../../users/entities/user.entity';
export declare class PointTransaction {
    id: number;
    userId: string;
    amount: number;
    type: string;
    description: string;
    createdAt: Date;
    user: User;
}
