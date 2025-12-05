import { PointsService } from './points.service';
export declare class PointsController {
    private readonly pointsService;
    constructor(pointsService: PointsService);
    checkIn(userId: string): Promise<{
        message: string;
        pointsEarned: number;
    }>;
    getHistory(userId: string): Promise<import("./entities/point-transaction.entity").PointTransaction[]>;
}
